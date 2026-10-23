# Sistema de Facturación

Aplicación web para gestionar ventas, clientes, inventario y reportes de un comercio. Incluye autenticación, separación de datos por empresa, facturas en PDF y exportación a CSV.

## Stack

| Tecnología | Uso |
|---|---|
| React 19 + Vite 8 | Interfaz y build |
| Zustand | Estado global |
| React Router 7 | Navegación |
| Supabase (Postgres + Auth + RLS) | Base de datos, login y seguridad multiempresa |
| @react-pdf/renderer | Facturas en PDF |
| Oxlint | Linter |

## Funcionalidades

- **Autenticación**: registro, login, sesión persistente y cierre de sesión.
- **Multiempresa**: cada usuario solo accede a los productos, clientes y ventas de su empresa mediante RLS.
- **Venta rápida**: búsqueda de productos, carrito, selección de cliente y medio de pago.
- **Facturación**: numeración secuencial por empresa, cálculo de subtotal/descuento/IVA/total y PDF.
- **Inventario**: CRUD de productos, alerta de stock bajo y descuento atómico de stock.
- **Clientes**: CRUD de clientes y alta rápida desde la venta.
- **Reportes**: métricas del día, ventas por medio de pago, gráfico por día, cierre de caja y exportación CSV.

## Seguridad

- Las tablas de negocio tienen RLS y filtran por `empresa_id`.
- `get_empresa_id()` obtiene la empresa del usuario autenticado.
- `garantizar_empresa()` crea la empresa y el perfil la primera vez que inicia sesión.
- `registrar_venta()` valida stock, toma precios y nombres desde la base, calcula los totales en el servidor y guarda todo en una transacción.
- La app usa únicamente la clave pública (`anon`) de Supabase. La `service_role` nunca se expone en el frontend.

## Puesta en marcha

1. Instalar dependencias:

```bash
npm install
```

2. Crear un proyecto en Supabase.

3. Ejecutar las migraciones en el SQL Editor, en este orden:

```text
supabase/migrations/002_rls_auth.sql
supabase/migrations/003_multi_tenant.sql
supabase/migrations/004_ventas.sql
supabase/migrations/005_reparar_f3.sql
supabase/migrations/006_endurecer_registrar_venta.sql
```

4. Copiar `.env.example` a `.env` y completar las variables:

```env
VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
VITE_SUPABASE_KEY=tu-anon-key-publica
```

5. Ejecutar la app:

```bash
npm run dev
```

Al registrarte se crea tu empresa y se adoptan los datos demo que no tengan `empresa_id`.

## Scripts

```bash
npm run dev      # servidor de desarrollo
npm run build    # build de producción
npm run preview  # previsualizar el build
npm run lint     # Oxlint
```

## Estructura

```text
src/
  components/
    clientes/    # lista y formulario de clientes
    factura/     # modal y PDF de factura
    inventario/  # productos, stock y proveedores
    layout/      # Header y Sidebar
    reportes/    # dashboard, gráfico, cierre de caja y exportación
    ui/          # Button, Input, Modal, Badge
    venta/       # buscador, carrito, panel de factura y pago
  data/          # datos iniciales/demo
  hooks/         # useFactura, useStock, useReportes
  lib/           # Supabase y configuración del negocio
  pages/         # Login, Venta, Clientes, Inventario y Reportes
  services/      # acceso a datos por entidad
  store/         # stores de Zustand
  utils/         # totales, moneda, numeración y CSV
supabase/
  migrations/    # esquema, RLS, ventas y hardening
```

## Limitaciones actuales

- Los proveedores se manejan con estado local del componente, sin persistencia.
- El historial de reportes se carga completo; conviene agregar paginación o filtros por rango de fechas para volúmenes grandes.
- El bundle principal supera los 500 kB; el siguiente paso es dividir rutas y componentes pesados con `lazy`.
