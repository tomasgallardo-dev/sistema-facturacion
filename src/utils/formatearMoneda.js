// formatearMoneda.js
// Formatea números como moneda argentina (ARS), ej: $12.345,67.
// Se conecta con: ninguna dependencia interna; utilidad exportada para toda la app.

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

