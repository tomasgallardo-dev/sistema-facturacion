// useStock.js
// Hook de stock: verifica disponibilidad de los items y descuenta stock al finalizar la venta.
// Se conecta con: store/useProductoStore.js (descontarStock contra Supabase) y components/venta/PanelFactura.jsx.

import useProductoStore from '../store/useProductoStore'

const useStock = () => {
  // Accedemos a la acción de descuento del store (verifica en la DB)
  const descontarStockDelStore = useProductoStore((s) => s.descontarStock)

  /**
   * Verifica si un producto tiene stock suficiente para la cantidad pedida.
   * @param {Object} producto - El producto a verificar.
   * @param {number} cantidad - Cantidad requerida (por defecto 1).
   * @returns {boolean} - true si hay stock suficiente.
   */
  const verificarStock = (producto, cantidad = 1) => {
    return producto.stock >= cantidad
  }

  /**
   * Descuenta el stock de una lista de items vendidos (secuencial).
   * @param {Array} items - Items de la venta [{ id, cantidad, ... }].
   */
  const descontarStock = async (items) => {
    for (const item of items) {
      await descontarStockDelStore(item.id, item.cantidad)
    }
  }

  /**
   * Verifica si TODOS los items de la venta tienen stock suficiente.
   * @param {Array} items - Items de la venta.
   * @returns {boolean} - true si todos tienen stock.
   */
  const verificarStockVenta = (items) => {
    return items.every((item) => verificarStock(item, item.cantidad))
  }

  return {
    verificarStock,
    descontarStock,
    verificarStockVenta,
  }
}

export default useStock