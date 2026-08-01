// formatearMoneda.js
// Utilidad para formatear números como moneda en pesos argentinos (ARS)
// Convierte un número (ej: 12345.67) en un string legible: $12.345,67
// Se usa en toda la aplicación para mostrar precios y totales de forma consistente.

/**
 * Formatea un número como moneda argentina.
 * @param {number|string} monto - El valor a formatear.
 * @returns {string} - El monto formateado, ej: "$12.345,67"
 */
export const formatearMoneda = (monto) => {
  // Si el valor no es un número válido, lo tratamos como 0
  const valor = Number(monto)
  if (isNaN(valor)) {
    return '$0'
  }

  // Usamos el locale es-AR para el formato de miles y decimales
  return `$${valor.toLocaleString('es-AR', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`
}

export default formatearMoneda

