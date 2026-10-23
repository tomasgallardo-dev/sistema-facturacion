// useStock.js
// Hook de stock: verifica disponibilidad antes de enviar la venta.
// El descuento real lo hace registrar_venta() en Supabase, de forma atómica.
// Se conecta con: components/venta/PanelFactura.jsx.

const useStock = () => {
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
   * Verifica si TODOS los items de la venta tienen stock suficiente.
   * @param {Array} items - Items de la venta.
   * @returns {boolean} - true si todos tienen stock.
   */
  const verificarStockVenta = (items) => {
    return items.every((item) => verificarStock(item, item.cantidad))
  }

  return {
    verificarStock,
    verificarStockVenta,
  }
}

export default useStock
