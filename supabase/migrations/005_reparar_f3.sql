-- =============================================================
-- REPARACIÓN F3 - Recrea las tablas de ventas limpias
-- Idempotente (se puede correr más de una vez).
-- Aplicar en el SQL Editor de Supabase en UNA sola pestaña.
-- =============================================================

-- 1) Quita las policies "Permitir todo" (dejaban acceso total)
drop policy if exists "Permitir todo" on public.ventas;
drop policy if exists "Permitir todo" on public.venta_items;
drop policy if exists "Permitir todo" on public.clientes;
drop policy if exists "Permitir todo" on public.productos;

-- 2) Borra las tablas que quedaron a medias y las crea de nuevo
drop table if exists public.venta_items;
drop table if exists public.ventas;
drop table if exists public.contadores;

create table public.ventas (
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

create table public.venta_items (
  id uuid primary key default gen_random_uuid(),
  venta_id uuid not null references public.ventas(id) on delete cascade,
  producto_id bigint references public.productos(id) on delete set null,
  nombre text not null,
  precio numeric(12,2) not null,
  cantidad integer not null check (cantidad > 0),
  subtotal numeric(12,2) not null
);

create table public.contadores (
  empresa_id uuid primary key references public.empresas(id) on delete cascade,
  ultimo_numero integer not null default 0
);

alter table public.ventas enable row level security;
alter table public.venta_items enable row level security;
alter table public.contadores enable row level security;

drop policy if exists "ventas_select_empresa" on public.ventas;
create policy "ventas_select_empresa" on public.ventas for select
  using (empresa_id = public.get_empresa_id());

drop policy if exists "ventas_insert_empresa" on public.ventas;
create policy "ventas_insert_empresa" on public.ventas for insert
  with check (empresa_id = public.get_empresa_id());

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

drop policy if exists "contadores_read_empresa" on public.contadores;
create policy "contadores_read_empresa" on public.contadores for select
  using (empresa_id = public.get_empresa_id());

-- 3) Función que registra la venta (se re-crea por seguridad)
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

  insert into public.contadores (empresa_id, ultimo_numero)
  values (v_emp_id, 0)
  on conflict (empresa_id) do nothing;

  select ultimo_numero into v_num
    from public.contadores
    where empresa_id = v_emp_id
    for update;

  v_num := v_num + 1;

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

  for item in
    select * from jsonb_to_recordset(p_venta->'items') as x(
      producto_id bigint, nombre text, precio numeric, cantidad integer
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

-- 4) Verificación
select table_name from information_schema.columns
where table_schema = 'public' and column_name = 'empresa_id'
group by table_name;