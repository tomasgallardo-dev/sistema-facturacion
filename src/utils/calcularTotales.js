// calcularTotales.js
// Calcula subtotal, descuento, IVA y total de los items del carrito.
// Se conecta con: lib/config.js (porcentajes por defecto) y components/venta/PanelFactura.jsx.

import CONFIG from '../lib/config'

// config = { iva, descuento } desde la empresa logueada (fallback CONFIG).
const calcularTotales = (items, config = CONFIG) => {
  const subtotal = items.reduce(
    (acumulado, item) => acumulado + item.precio * item.cantidad, 0
  )

  const descuento = subtotal * config.descuento
  const baseConDescuento = subtotal - descuento
  const iva = baseConDescuento * config.iva
  const total = baseConDescuento + iva

  return { subtotal, descuento, iva, total }
}

export default calcularTotales