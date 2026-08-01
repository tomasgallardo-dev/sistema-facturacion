# 🧾 Sistema de Facturación

Sistema de facturación completo desarrollado con **React + Vite**, que permite gestionar ventas, clientes, inventario, proveedores y reportes, con generación de facturas en PDF.

## ✨ Características

### Fase 1 - Venta y Facturación
- **Venta rápida**: buscador de productos por nombre o categoría.
- **Carrito de compra**: agregar, restar y eliminar productos.
- **Selección de cliente**: catálogo de clientes + alta rápida desde la venta.
- **Medio de pago**: efectivo, tarjeta o transferencia.
- **Cálculo automático**: subtotal, descuento 10%, IVA 21% y total.
- **Factura PDF**: previsualización y descarga con `@react-pdf/renderer`.
- **Número de factura**: generación secuencial (0001-XXXXXXXX).

### Fase 2 - Inventario
- **CRUD de productos**: alta, edición y eliminación.
- **Alerta de stock bajo**: aviso visual de productos con stock ≤ 3.
- **Descuento automático de stock** al finalizar cada venta.
- **Proveedores**: CRUD completo de proveedores.

### Fase 3 - Reportes
- **Dashboard**: tarjetas con ingresos totales, ventas, items vendidos y ticket promedio.
- **Gráfico de ventas por día**: barras con CSS puro.
- **Cierre de caja**: resumen del día por medio de pago.
- **Exportación a Excel**: descarga de CSV compatible con Excel.

### UI Compartido
- Componentes reutilizables: `Button`, `Input`, `Modal`, `Badge`.

## 🗂️ Estructura del proyecto

```
public/
└── components/        # Componentes React
    ├── clientes/      # Lista y formulario de clientes
    ├── factura/       # Panel, items, modal y PDF de factura
    ├── inventario/    # Productos, alertas de stock y proveedores
    ├── layout/        # Header y Sidebar
    ├── reportes/      # Dashboard, gráfico, cierre de caja, exportación
    ├── ui/            # Componentes UI reutilizables
    └── venta/         # Buscador, tarjeta de producto, cliente, pago
src/
├── App.jsx            # Componente principal con rutas
├── data/              # Datos iniciales de productos y clientes
├── hooks/             # useFactura, useStock, useReportes
├── pages/             # Venta, Clientes, Inventario, Reportes
├── store/             # Stores de Zustand (venta, ventas, producto, cliente, reporte)
└── utils/             # Utilidades (totales, moneda, número factura, excel)
```

## 🚀 Instalación y ejecución

```bash
# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev

# Compilar para producción
npm run build

# Ejecutar el linter
npm run lint
```

## 🛠️ Stack tecnológico

| Tecnología | Uso |
|---|---|
| **React 19** | Interfaz de usuario |
| **Vite 8** | Bundler y servidor de desarrollo |
| **Zustand** | Manejo de estado global |
| **React Router 7** | Navegación entre páginas |
| **@react-pdf/renderer** | Generación de facturas en PDF |
| **Oxlint** | Linter |

