-- =============================================================
-- S1 - Multi-tenant: cada cliente ve SU empresa
-- -----------------------------------------------------------------
-- REEMPLAZA a 002_rls_auth.sql (sus policies se eliminan acá).
--
-- Qué hace:
--   1. Crea "empresas" (los datos del comercio: nombre, cuit, IVA,
--      descuento, punto de venta) -> cada cliente tiene la suya.
--   2. Crea "perfiles" (vincula a cada usuario con su empresa).
--   3. Agrega empresa_id a productos y clientes.
--   4. Policies de RLS POR EMPRESA: un usuario SOLO ve los datos
--      de su propia empresa.
--   5. Función garantizar_empresa(): al loguear, si el usuario no
--      tiene empresa le crea una "Mi Negocio" y "adopta" los datos
--      de la demo (los que quedaron sin empresa_id).
--
-- Correr UNA vez en el SQL Editor (después del 002).
-- =============================================================

-- ---------- TABLAS ----------
create table if not exists public.empresas (
  id uuid primary key default gen_random_uuid(),
  nombre text not null default 'Mi Negocio',
  cuit text default '',
  direccion text default '',
  punto_venta text not null default '0001',
  iva numeric(5,4) not null default 0.2100,
  descuento numeric(5,4) not null default 0.1000,
  stock_bajo integer not null default 3,
  created_at timestamptz not null default now()
);

create table if not exists public.perfiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  empresa_id uuid not null references public.empresas(id) on delete cascade,
  rol text not null default 'dueno',
  created_at timestamptz not null default now()
);

-- ---------- RLS TABLAS NUEVAS ----------
alter table public.empresas enable row level security;
alter table public.perfiles enable row level security;

-- ---------- HELPER: empresa del usuario actual ----------
create or replace function public.get_empresa_id()
returns uuid
language sql
stable
security definer
set search_path = public
as $$
  select p.empresa_id from public.perfiles p where p.user_id = auth.uid()
$$;

-- ---------- POLICIES EMPRESAS ----------
drop policy if exists "empresas_select_propia" on public.empresas;
create policy "empresas_select_propia" on public.empresas for select
  using (id = public.get_empresa_id());

drop policy if exists "empresas_update_propia" on public.empresas;
create policy "empresas_update_propia" on public.empresas for update
  using (id = public.get_empresa_id())
  with check (id = public.get_empresa_id());

-- ---------- POLICIES PERFILES ----------
drop policy if exists "perfiles_select_propio" on public.perfiles;
create policy "perfiles_select_propio" on public.perfiles for select
  using (user_id = auth.uid());

drop policy if exists "perfiles_insert_propio" on public.perfiles;
create policy "perfiles_insert_propio" on public.perfiles for insert
  with check (user_id = auth.uid());

-- ---------- COLUMNA empresa_id EN TABLAS EXISTENTES ----------
alter table public.productos add column if not exists empresa_id uuid references public.empresas(id) on delete cascade;
alter table public.clientes add column if not exists empresa_id uuid references public.empresas(id) on delete cascade;

create index if not exists productos_empresa_id_idx on public.productos (empresa_id);
create index if not exists clientes_empresa_id_idx on public.clientes (empresa_id);

-- ---------- REEMPLAZO DE LAS POLICIES DE 002 (AHORA POR EMPRESA) ----------
-- PRODUCTOS
drop policy if exists "productos_read_autenticados" on public.productos;
drop policy if exists "productos_insert_autenticados" on public.productos;
drop policy if exists "productos_update_autenticados" on public.productos;
drop policy if exists "productos_delete_autenticados" on public.productos;

create policy "productos_select_empresa" on public.productos for select
  using (empresa_id = public.get_empresa_id());
create policy "productos_insert_empresa" on public.productos for insert
  with check (empresa_id = public.get_empresa_id());
create policy "productos_update_empresa" on public.productos for update
  using (empresa_id = public.get_empresa_id())
  with check (empresa_id = public.get_empresa_id());
create policy "productos_delete_empresa" on public.productos for delete
  using (empresa_id = public.get_empresa_id());

-- CLIENTES
drop policy if exists "clientes_read_autenticados" on public.clientes;
drop policy if exists "clientes_insert_autenticados" on public.clientes;
drop policy if exists "clientes_update_autenticados" on public.clientes;
drop policy if exists "clientes_delete_autenticados" on public.clientes;

create policy "clientes_select_empresa" on public.clientes for select
  using (empresa_id = public.get_empresa_id());
create policy "clientes_insert_empresa" on public.clientes for insert
  with check (empresa_id = public.get_empresa_id());
create policy "clientes_update_empresa" on public.clientes for update
  using (empresa_id = public.get_empresa_id())
  with check (empresa_id = public.get_empresa_id());
create policy "clientes_delete_empresa" on public.clientes for delete
  using (empresa_id = public.get_empresa_id());

-- ---------- FUNCIÓN: garantizar empresa al loguear ----------
-- Crea la empresa + perfíl del usuario si no existen, "adopta"
-- los datos de la demo (sin empresa_id) y devuelve su empresa.
-- Es SECURITY DEFINER: corre como postgres y puede crear el perfíl
-- sin que el usuario tenga permisos de escritura sobre la tabla.
create or replace function public.garantizar_empresa()
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_emp_id uuid;
  v_json jsonb;
begin
  if v_uid is null then
    raise exception 'No autenticado';
  end if;

  select p.empresa_id into v_emp_id
    from public.perfiles p
    where p.user_id = v_uid;

  if v_emp_id is null then
    insert into public.empresas (nombre, cuit, direccion)
    values ('Mi Negocio', '', '')
    returning id into v_emp_id;

    insert into public.perfiles (user_id, empresa_id)
    values (v_uid, v_emp_id);

    -- Migración de la instalación previa (solo datos de la demo)
    update public.productos set empresa_id = v_emp_id where empresa_id is null;
    update public.clientes  set empresa_id = v_emp_id where empresa_id is null;
  end if;

  select to_jsonb(e) into v_json
    from public.empresas e
    where e.id = v_emp_id;

  return v_json;
end;
$$;

grant execute on function public.garantizar_empresa() to authenticated;