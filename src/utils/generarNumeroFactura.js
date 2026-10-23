// generarNumeroFactura.js
// Genera números de factura secuenciales formato AFIP (PV-00000001); el contador es por sesión.
// Se conecta con: hooks/useFactura.js (único consumidor, lo usa al crear cada factura).

// Contador interno que se incrementa con cada factura generada
let ultimoNumero = 0

/**
 * Genera el siguiente número de factura de la secuencia.
 * @param {string} puntoVenta - Punto de venta AFIP (default '0001').
 * @returns {string} - Número de factura formateado, ej: "0001-00000001"
 */
export const generarNumeroFactura = (puntoVenta = '0001') => {
  // Incrementamos el contador en 1
  ultimoNumero += 1

  // Formateamos con 8 dígitos, rellenando con ceros a la izquierda
  const numero = String(ultimoNumero).padStart(8, '0')

  return `${puntoVenta}-${numero}`
}

/**
 * Reinicia el contador de facturas. Útil para pruebas o inicio de día.
 */
export const resetearContador = () => {
  ultimoNumero = 0
}

export default generarNumeroFactura

