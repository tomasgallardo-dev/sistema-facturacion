// generarNumeroFactura.js
// Genera números de factura secuenciales con el formato estándar AFIP:
// PUNTO_DE_VENTA (4 dígitos) - NÚMERO (8 dígitos)
// Ejemplo: "0001-00000042"
//
// NOTA: El contador es por sesión (se reinicia al recargar la página).
// En un sistema real, el número debería persistirse en una base de datos.

// Punto de venta fijo del comercio (configurable)
const PUNTO_VENTA = '0001'

// Contador interno que se incrementa con cada factura generada
let ultimoNumero = 0

/**
 * Genera el siguiente número de factura de la secuencia.
 * @returns {string} - Número de factura formateado, ej: "0001-00000001"
 */
export const generarNumeroFactura = () => {
  // Incrementamos el contador en 1
  ultimoNumero += 1

  // Formateamos con 8 dígitos, rellenando con ceros a la izquierda
  const numero = String(ultimoNumero).padStart(8, '0')

  return `${PUNTO_VENTA}-${numero}`
}

/**
 * Reinicia el contador de facturas. Útil para pruebas o inicio de día.
 */
export const resetearContador = () => {
  ultimoNumero = 0
}

export default generarNumeroFactura

