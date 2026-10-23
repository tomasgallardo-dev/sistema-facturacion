-- =============================================================
-- Datos demo: 5 productos por categoría + 5 clientes
-- -------------------------------------------------------------
-- Ejecutar UNA vez en Supabase > SQL Editor.
--
-- Por defecto carga los datos en el usuario MÁS RECIENTE.
-- Si querés apuntar a un usuario puntual, completá v_email.
-- Es idempotente: no duplica productos ni clientes existentes.
-- =============================================================

begin;

do $do$
declare
  v_email text := null; -- Ej: 'tomasgallardo272@gmail.com'
  v_user_id uuid;
  v_emp_id uuid;
begin
  if v_email is null then
    select id into v_user_id
    from auth.users
    where email is not null
    order by created_at desc
    limit 1;
  else
    select id into v_user_id
    from auth.users
    where lower(email) = lower(v_email)
    order by created_at desc
    limit 1;
  end if;

  if v_user_id is null then
    raise exception 'No se encontró un usuario. Completá v_email con el email de tu cuenta.';
  end if;

  select empresa_id into v_emp_id
  from public.perfiles
  where user_id = v_user_id;

  if v_emp_id is null then
    insert into public.empresas (nombre, cuit, direccion)
    values ('Mi Negocio', '', '')
    returning id into v_emp_id;

    insert into public.perfiles (user_id, empresa_id)
    values (v_user_id, v_emp_id);
  end if;

  insert into public.productos (empresa_id, nombre, categoria, precio, stock, codigo)
  select v_emp_id, x.nombre, x.categoria, x.precio, x.stock, x.codigo
  from jsonb_to_recordset($demo$[
    {"nombre":"Café de especialidad 250 g","categoria":"Café","precio":7800,"stock":18,"codigo":"DEMO-CAF-01"},
    {"nombre":"Café molido 500 g","categoria":"Café","precio":9200,"stock":14,"codigo":"DEMO-CAF-02"},
    {"nombre":"Café en grano 1 kg","categoria":"Café","precio":16800,"stock":8,"codigo":"DEMO-CAF-03"},
    {"nombre":"Café descafeinado 250 g","categoria":"Café","precio":8200,"stock":6,"codigo":"DEMO-CAF-04"},
    {"nombre":"Filtro de papel N° 4","categoria":"Café","precio":1800,"stock":25,"codigo":"DEMO-CAF-05"},

    {"nombre":"Yerba mate orgánica 1 kg","categoria":"Yerba","precio":6200,"stock":12,"codigo":"DEMO-YER-01"},
    {"nombre":"Yerba mate despalada 500 g","categoria":"Yerba","precio":3800,"stock":16,"codigo":"DEMO-YER-02"},
    {"nombre":"Yerba mate compuesta 1 kg","categoria":"Yerba","precio":5900,"stock":9,"codigo":"DEMO-YER-03"},
    {"nombre":"Yerba mate premium 500 g","categoria":"Yerba","precio":4700,"stock":5,"codigo":"DEMO-YER-04"},
    {"nombre":"Mate de calabaza","categoria":"Yerba","precio":6500,"stock":4,"codigo":"DEMO-YER-05"},

    {"nombre":"Té verde sencha 100 g","categoria":"Té","precio":4900,"stock":10,"codigo":"DEMO-TE-01"},
    {"nombre":"Té negro Earl Grey 100 g","categoria":"Té","precio":4500,"stock":11,"codigo":"DEMO-TE-02"},
    {"nombre":"Té rojo pu-erh 100 g","categoria":"Té","precio":5600,"stock":7,"codigo":"DEMO-TE-03"},
    {"nombre":"Té blanco pajarita 50 g","categoria":"Té","precio":6100,"stock":3,"codigo":"DEMO-TE-04"},
    {"nombre":"Infusión de jengibre y limón","categoria":"Té","precio":3200,"stock":15,"codigo":"DEMO-TE-05"},

    {"nombre":"Alfajor de pistacho","categoria":"Dulces","precio":2300,"stock":0,"codigo":"DEMO-DUL-01"},
    {"nombre":"Chocolate 70% cacao","categoria":"Dulces","precio":3600,"stock":21,"codigo":"DEMO-DUL-02"},
    {"nombre":"Dulce de leche artesanal 500 g","categoria":"Dulces","precio":5800,"stock":8,"codigo":"DEMO-DUL-03"},
    {"nombre":"Miel de azahar 500 g","categoria":"Dulces","precio":5400,"stock":12,"codigo":"DEMO-DUL-04"},
    {"nombre":"Barrita de cereal y cacao","categoria":"Dulces","precio":1900,"stock":30,"codigo":"DEMO-DUL-05"},

    {"nombre":"Granola artesanal 500 g","categoria":"Desayuno","precio":4100,"stock":7,"codigo":"DEMO-DES-01"},
    {"nombre":"Avena instantánea 500 g","categoria":"Desayuno","precio":2600,"stock":14,"codigo":"DEMO-DES-02"},
    {"nombre":"Mantequilla de maní 350 g","categoria":"Desayuno","precio":4900,"stock":6,"codigo":"DEMO-DES-03"},
    {"nombre":"Pan integral de masa madre","categoria":"Desayuno","precio":3200,"stock":4,"codigo":"DEMO-DES-04"},
    {"nombre":"Blend de semillas 250 g","categoria":"Desayuno","precio":2900,"stock":10,"codigo":"DEMO-DES-05"}
  ]$demo$::jsonb) as x(nombre text, categoria text, precio numeric, stock integer, codigo text)
  where not exists (
    select 1
    from public.productos p
    where p.empresa_id = v_emp_id
      and (p.nombre = x.nombre or p.codigo = x.codigo)
  );

  insert into public.clientes (empresa_id, nombre, cuit, "condicionIva", "tipoComprobante")
  select v_emp_id, x.nombre, x.cuit, x."condicionIva", x."tipoComprobante"
  from jsonb_to_recordset($demo$[
    {"nombre":"Estudio North","cuit":"30-71234567-8","condicionIva":"Responsable Inscripto","tipoComprobante":"Factura A"},
    {"nombre":"Lucía Herrera","cuit":"27-38456123-4","condicionIva":"Monotributista","tipoComprobante":"Factura B"},
    {"nombre":"Almacén Los Andes","cuit":"30-70987654-3","condicionIva":"Responsable Inscripto","tipoComprobante":"Factura A"},
    {"nombre":"Mateo Ruiz","cuit":"20-42123456-7","condicionIva":"Consumidor Final","tipoComprobante":"Factura B"},
    {"nombre":"Café Martínez Sucursal 12","cuit":"30-68887777-1","condicionIva":"Responsable Inscripto","tipoComprobante":"Factura A"}
  ]$demo$::jsonb) as x(nombre text, cuit text, "condicionIva" text, "tipoComprobante" text)
  where not exists (
    select 1
    from public.clientes c
    where c.empresa_id = v_emp_id
      and c.nombre = x.nombre
  );

  raise notice 'Datos demo cargados para el usuario %', v_user_id;
end
$do$;

commit;
