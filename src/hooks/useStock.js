// useStock.js
// Hook para manejar la lógica de stock de los productos.
// Se encarga de:
//   - Verificar si hay stock suficiente para vender.
//   - Descontar stock automáticamente al finalizar una venta.
//   - Validar que TODOS los items de la venta tengan disponibilidad.

import useProductoStore from '../store/useProductoStore'

const useStock = () => {
  // Accedemos al store de productos para actualizar el stock
  const { actualizarStock } = useProductoStore()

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
   * Descuenta el stock de una lista de items vendidos.
   * @param {Array} items - Items de la venta [{ id, cantidad, ... }].
   */
  const descontarStock = (items) => {
    items.forEach((item) => {
      // actualizarStock suma la cantidad; pasamos negativa para restar
      actualizarStock(item.id, -item.cantidad)
    })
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

