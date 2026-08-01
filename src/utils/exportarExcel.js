// exportarExcel.js
// Utilidad para exportar datos a un archivo .csv compatible con Excel.
// Usamos el formato CSV con separador ";" (típico en Excel en español)
// y codificación UTF-8 con BOM para que los acentos se vean bien.
//
// La función devuelve un "download" automático del archivo generado.

/**
 * Convierte un arreglo de objetos a una fila CSV.
 * @param {Array<Object>} datos - Los datos a exportar.
 * @param {Array<{key: string, label: string}>} columnas - Definición de columnas.
 * @returns {string} - Contenido CSV completo.
 */
const generarCSV = (datos, columnas) => {
  // Encabezado: nombres de las columnas
  const header = columnas.map((col) => col.label).join(';')

  // Filas de datos
  const filas = datos.map((fila) =>
    columnas
      .map((col) => {
        const valor = fila[col.key]
        // Escapamos valores que contengan ";" "," o saltos de línea
        if (valor === null || valor === undefined) return ''
        const texto = String(valor)
        if (/[";\n]/.test(texto)) {
          return `"${texto.replace(/"/g, '""')}"`
        }
        return texto
      })
      .join(';')
  )

  return [header, ...filas].join('\n')
}

/**
 * Descarga un archivo CSV con los datos proporcionados.
 * @param {Array<Object>} datos - Los datos a exportar.
 * @param {Array<{key: string, label: string}>} columnas - Columnas del CSV.
 * @param {string} nombreArchivo - Nombre del archivo (sin extensión).
 */
export const exportarCSV = (datos, columnas, nombreArchivo) => {
  const csv = generarCSV(datos, columnas)

  // BOM UTF-8 para compatibilidad con acentos en Excel
  const blob = new Blob(['\uFEFF' + csv], {
    type: 'text/csv;charset=utf-8;',
  })

  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `${nombreArchivo}.csv`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

/**
 * Exporta el historial de ventas a Excel (CSV).
 * @param {Array<Object>} ventas - Lista de ventas.
 * @param {string} nombreArchivo - Nombre del archivo (opcional).
 */
export const exportarVentasExcel = (ventas, nombreArchivo = 'ventas') => {
  const columnas = [
    { key: 'numero', label: 'N° Factura' },
    { key: 'fecha', label: 'Fecha' },
    { key: 'clienteNombre', label: 'Cliente' },
    { key: 'items', label: 'Items' },
    { key: 'total', label: 'Total' },
    { key: 'medioPago', label: 'Medio de pago' },
  ]

  // Transformamos las ventas al formato plano que espera el CSV
  const datosPlanos = ventas.map((venta) => ({
    numero: venta.numero || '',
    fecha: venta.fecha || '',
    clienteNombre: venta.cliente?.nombre || 'Consumidor Final',
    items: (venta.items || []).length,
    total: venta.totales?.total || 0,
    medioPago: venta.medioPago || 'efectivo',
  }))

  exportarCSV(datosPlanos, columnas, nombreArchivo)
}

export default exportarVentasExcel

