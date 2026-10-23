-- =============================================================
-- F3 - Ventas persistidas + número de factura real y secuencial
-- -----------------------------------------------------------------
-- Reemplaza el contador en memoria de la app (que se reiniciaba al
-- recargar la página y podía duplicar números). Todo pasa a la DB.
--
-- Qué hace:
--   1. Crea "ventas" (cabecera) y "venta_items" (detalle).
--   2. Crea "contadores": número de factura secuencial POR EMPRESA.
--   3. Función registrar_venta(): en UNA SOLA transacción toma el
--      número, guarda la venta + sus items y descuenta el stock
--      verificando disponibilidad. Si algo falla, no se guarda nada.
--   4. Policies RLS por empresa (misma lógica que S1).
--
-- La app ya NO descuenta stock por separado: todo lo hace esta función.
-- Correr UNA vez en el SQL Editor (después del 003).
-- =============================================================

-- ---------- TABLAS ----------
create table if not exists public.ventas (
  id uuid primary key default gen_random_uuid(),
  empresa_id uuid not null references public.empresas(id) on delete cascade,
  numero text not null,
  fecha timestamptz not null default now(),
  cliente_nombre text,
  cliente_cuit text,
  cliente_condicion_iva text,
  cliente_tipo_comprobante text,
  subtotal numeric(12,2) not null default 0,
  descuento numeric(12,2) not null default 0,
  iva numeric(12,2) not null default 0,
  total numeric(12,2) not null default 0,
  medio_pago text not null default 'efectivo',
  created_at timestamptz not null default now(),
  unique (empresa_id, numero)
);

create table if not exists public.venta_items (
  id uuid primary key default gen_random_uuid(),
  venta_id uuid not null references public.ventas(id) on delete cascade,
  producto_id uuid references public.productos(id) on delete set null,
  nombre text not null,
  precio numeric(12,2) not null,
  cantidad integer not null check (cantidad > 0),
  subtotal numeric(12,2) not null
);

create table if not exists public.contadores (
  empresa_id uuid primary key references public.empresas(id) on delete cascade,
  ultimo_numero integer not null default 0
);

-- ---------- RLS ----------
alter table public.ventas enable row level security;
alter table public.venta_items enable row level security;
alter table public.contadores enable row level security;

-- VENTAS
drop policy if exists "ventas_select_empresa" on public.ventas;
create policy "ventas_select_empresa" on public.ventas for select
  using (empresa_id = public.get_empresa_id());

drop policy if exists "ventas_insert_empresa" on public.ventas;
create policy "ventas_insert_empresa" on public.ventas for insert
  with check (empresa_id = public.get_empresa_id());

-- DETALLE (solo si la cabecera pertenece a la empresa del usuario)
drop policy if exists "venta_items_select_empresa" on public.venta_items;
create policy "venta_items_select_empresa" on public.venta_items for select
  using (exists (
    select 1 from public.ventas v
    where v.id = venta_id and v.empresa_id = public.get_empresa_id()
  ));

drop policy if exists "venta_items_insert_empresa" on public.venta_items;
create policy "venta_items_insert_empresa" on public.venta_items for insert
  with check (exists (
    select 1 from public.ventas v
    where v.id = venta_id and v.empresa_id = public.get_empresa_id()
  ));

-- CONTADORES: lectura permitida, escritura SOLO por la función
drop policy if exists "contadores_read_empresa" on public.contadores;
create policy "contadores_read_empresa" on public.contadores for select
  using (empresa_id = public.get_empresa_id());

-- ---------- FUNCIÓN: registra la venta de forma ATÓMICA ----------
-- Security definer → corre como postgres (dueño de las tablas), así que
-- puede insertar ventas/items, mover el contador y descontar stock
-- aunque el usuario solo tenga permisos de lectura/ejecución.
create or replace function public.registrar_venta(p_venta jsonb)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_emp_id uuid;
  v_num integer;
  v_punto_venta text;
  v_venta_id uuid;
  v_prod_actualizados integer;
  item record;
  v_json jsonb;
begin
  if v_uid is null then
    raise exception 'No autenticado';
  end if;

  v_emp_id := public.get_empresa_id();
  if v_emp_id is null then
    raise exception 'No tenés una empresa asociada';
  end if;

  select e.punto_venta into v_punto_venta
    from public.empresas e where e.id = v_emp_id;

  -- Número secuencial POR EMPRESA. El "for update" bloquea la fila del
  -- contador: aunque dos cajas vendan a la vez, no se repite ninguno.
  insert into public.contadores (empresa_id, ultimo_numero)
  values (v_emp_id, 0)
  on conflict (empresa_id) do nothing;

  select ultimo_numero into v_num
    from public.contadores
    where empresa_id = v_emp_id
    for update;

  v_num := v_num + 1;

  -- Cabecera
  insert into public.ventas (
    empresa_id, numero, fecha,
    cliente_nombre, cliente_cuit, cliente_condicion_iva, cliente_tipo_comprobante,
    subtotal, descuento, iva, total, medio_pago
  ) values (
    v_emp_id,
    format('%s-%s', v_punto_venta, lpad(v_num::text, 8, '0')),
    now(),
    p_venta->>'cliente_nombre',
    p_venta->>'cliente_cuit',
    p_venta->>'cliente_condicion_iva',
    p_venta->>'cliente_tipo_comprobante',
    (p_venta->>'subtotal')::numeric,
    (p_venta->>'descuento')::numeric,
    (p_venta->>'iva')::numeric,
    (p_venta->>'total')::numeric,
    p_venta->>'medio_pago'
  ) returning id into v_venta_id;

  update public.contadores set ultimo_numero = v_num where empresa_id = v_emp_id;

  -- Detalle + descuento de stock (con verificación REAL en la DB)
  for item in
    select * from jsonb_to_recordset(p_venta->'items') as x(
      producto_id uuid, nombre text, precio numeric, cantidad integer
    )
  loop
    update public.productos
      set stock = stock - item.cantidad
      where id = item.producto_id and stock >= item.cantidad;

    get diagnostics v_prod_actualizados = row_count;

    if v_prod_actualizados = 0 then
      raise exception 'Stock insuficiente para %', item.nombre;
    end if;

    insert into public.venta_items (venta_id, producto_id, nombre, precio, cantidad, subtotal)
    values (v_venta_id, item.producto_id, item.nombre, item.precio, item.cantidad, item.precio * item.cantidad);
  end loop;

  select to_jsonb(v) into v_json from public.ventas v where v.id = v_venta_id;

  if v_json is null then
    raise exception 'No se pudo leer la venta guardada';
  end if;

  return v_json;
end;
$$;

grant execute on function public.registrar_venta(p_venta jsonb) to authenticated;