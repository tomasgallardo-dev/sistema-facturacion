-- =============================================================
-- 006 - Endurece registrar_venta()
-- -----------------------------------------------------------------
-- La versión anterior confiaba en el precio, el nombre y los totales
-- que enviaba el cliente. Eso permitía manipular importes y operar
-- sobre productos de otra empresa (la función corre como definer).
--
-- Ahora la función:
--   1. Valida que la venta tenga items y cantidades positivas.
--   2. Busca cada producto por id + empresa_id (nunca por id solo).
--   3. Toma nombre y precio desde la base, no desde el navegador.
--   4. Calcula subtotal, descuento, IVA y total en el servidor.
--   5. Descuenta stock con verificación atómica y devuelve el detalle.
--
-- Correr UNA vez en el SQL Editor de Supabase (después del 005).
-- =============================================================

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
  v_iva numeric;
  v_descuento_pct numeric;
  v_venta_id uuid;
  v_medio_pago text;
  v_prod_nombre text;
  v_prod_precio numeric(12,2);
  v_prod_actualizados integer;
  v_subtotal numeric := 0;
  v_descuento numeric(12,2) := 0;
  v_iva_monto numeric(12,2) := 0;
  v_total numeric(12,2) := 0;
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

  if p_venta is null
     or jsonb_typeof(p_venta->'items') is distinct from 'array'
     or jsonb_array_length(p_venta->'items') = 0 then
    raise exception 'La venta no tiene items';
  end if;

  v_medio_pago := coalesce(nullif(p_venta->>'medio_pago', ''), 'efectivo');

  select
    coalesce(e.punto_venta, '0001'),
    coalesce(e.iva, 0),
    coalesce(e.descuento, 0)
  into v_punto_venta, v_iva, v_descuento_pct
  from public.empresas e
  where e.id = v_emp_id;

  if not found then
    raise exception 'No se encontró la empresa';
  end if;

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

  -- Primera pasada: valida stock, descuenta y calcula totales con datos
  -- de la base. Si algo falla, la transacción completa se revierte.
  for item in
    select * from jsonb_to_recordset(p_venta->'items') as x(
      producto_id bigint, cantidad integer
    )
  loop
    if item.producto_id is null or item.cantidad is null or item.cantidad <= 0 then
      raise exception 'Item inválido en la venta';
    end if;

    select p.nombre, p.precio
    into v_prod_nombre, v_prod_precio
    from public.productos p
    where p.id = item.producto_id
      and p.empresa_id = v_emp_id
    for update;

    if not found then
      raise exception 'Producto no encontrado: %', item.producto_id;
    end if;

    update public.productos
    set stock = stock - item.cantidad
    where id = item.producto_id
      and empresa_id = v_emp_id
      and stock >= item.cantidad;

    get diagnostics v_prod_actualizados = row_count;

    if v_prod_actualizados = 0 then
      raise exception 'Stock insuficiente para %', v_prod_nombre;
    end if;

    v_subtotal := v_subtotal + (v_prod_precio * item.cantidad);
  end loop;

  v_subtotal := round(v_subtotal, 2);
  v_descuento := round(v_subtotal * v_descuento_pct, 2);
  v_iva_monto := round((v_subtotal - v_descuento) * v_iva, 2);
  v_total := round(v_subtotal - v_descuento + v_iva_monto, 2);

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
    v_subtotal,
    v_descuento,
    v_iva_monto,
    v_total,
    v_medio_pago
  ) returning id into v_venta_id;

  update public.contadores
  set ultimo_numero = v_num
  where empresa_id = v_emp_id;

  -- Segunda pasada: guarda el detalle con nombre/precio de la base.
  for item in
    select * from jsonb_to_recordset(p_venta->'items') as x(
      producto_id bigint, cantidad integer
    )
  loop
    select p.nombre, p.precio
    into v_prod_nombre, v_prod_precio
    from public.productos p
    where p.id = item.producto_id
      and p.empresa_id = v_emp_id;

    if not found then
      raise exception 'Producto no encontrado: %', item.producto_id;
    end if;

    insert into public.venta_items (
      venta_id, producto_id, nombre, precio, cantidad, subtotal
    ) values (
      v_venta_id,
      item.producto_id,
      v_prod_nombre,
      v_prod_precio,
      item.cantidad,
      round(v_prod_precio * item.cantidad, 2)
    );
  end loop;

  -- Devuelve la cabecera + el detalle real guardado. El frontend usa
  -- estos valores para mostrar y generar el PDF.
  select to_jsonb(v) || jsonb_build_object(
    'items',
    coalesce((
      select jsonb_agg(jsonb_build_object(
        'id', vi.producto_id,
        'nombre', vi.nombre,
        'precio', vi.precio,
        'cantidad', vi.cantidad,
        'subtotal', vi.subtotal
      ) order by vi.nombre)
      from public.venta_items vi
      where vi.venta_id = v_venta_id
    ), '[]'::jsonb)
  )
  into v_json
  from public.ventas v
  where v.id = v_venta_id;

  if v_json is null then
    raise exception 'No se pudo leer la venta guardada';
  end if;

  return v_json;
end;
$$;

grant execute on function public.registrar_venta(p_venta jsonb) to authenticated;
