// config.js
// Valores por defecto del comercio, usados como fallback cuando no hay sesión/empresa logueada.
// Se usa como fallback en: components/venta, inventario y reportes, store/useVentaStore.js y hooks/useFactura.js.

export const CONFIG = {
  // Datos del comercio emisor
  empresa: {
    nombre: 'Supermercado JS',
    cuit: '30-12345678-9',
    direccion: 'Corrientes, Argentina',
  },
  // Punto de venta AFIP (4 dígitos fijos)
  puntoVenta: '0001',
  // Impuestos y descuentos
  iva: 0.21,
  descuento: 0.10,
  // Umbral para alertar stock bajo
  stockBajo: 3,
  // Medios de pago disponibles
  mediosPago: [
    { id: 'efectivo', label: '💵 Efectivo' },
    { id: 'tarjeta', label: '💳 Tarjeta' },
    { id: 'transferencia', label: '🏦 Transferencia' },
  ],
  medioPagoLabels: {
    efectivo: 'Efectivo',
    tarjeta: 'Tarjeta',
    transferencia: 'Transferencia',
  },
}

export default CONFIG