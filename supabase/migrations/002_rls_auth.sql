-- =============================================================
-- F2 - Seguridad con Supabase Auth + RLS
-- Ejecutar UNA vez en el SQL Editor de Supabase.
--
-- Qué hace:
--   1. Activa Row Level Security en las tablas (sin policies, nadie accede).
--   2. Crea policies que SOLO permiten operar a usuarios autenticados
--      (auth.role() = 'authenticated').
--
-- IMPORTANTE: corré este script DESPUÉS de haber creado tu usuario
-- (Authentication > Users, o registrándote desde la app).
-- =============================================================

-- ---------- PRODUCTOS ----------
alter table public.productos enable row level security;

drop policy if exists "productos_read_autenticados" on public.productos;
create policy "productos_read_autenticados"
  on public.productos for select
  using (auth.role() = 'authenticated');

drop policy if exists "productos_insert_autenticados" on public.productos;
create policy "productos_insert_autenticados"
  on public.productos for insert
  with check (auth.role() = 'authenticated');

drop policy if exists "productos_update_autenticados" on public.productos;
create policy "productos_update_autenticados"
  on public.productos for update
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

drop policy if exists "productos_delete_autenticados" on public.productos;
create policy "productos_delete_autenticados"
  on public.productos for delete
  using (auth.role() = 'authenticated');

-- ---------- CLIENTES ----------
alter table public.clientes enable row level security;

drop policy if exists "clientes_read_autenticados" on public.clientes;
create policy "clientes_read_autenticados"
  on public.clientes for select
  using (auth.role() = 'authenticated');

drop policy if exists "clientes_insert_autenticados" on public.clientes;
create policy "clientes_insert_autenticados"
  on public.clientes for insert
  with check (auth.role() = 'authenticated');

drop policy if exists "clientes_update_autenticados" on public.clientes;
create policy "clientes_update_autenticados"
  on public.clientes for update
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

drop policy if exists "clientes_delete_autenticados" on public.clientes;
create policy "clientes_delete_autenticados"
  on public.clientes for delete
  using (auth.role() = 'authenticated');