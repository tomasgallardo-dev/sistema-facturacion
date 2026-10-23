// exportarExcel.js
// Convierte el historial de ventas a CSV compatible con Excel y lo descarga.
// Se conecta con: components/reportes/ExportarExcel.jsx (único consumidor).

export const exportarVentasCSV = (ventas, nombreArchivo = 'ventas.csv') => {
  const encabezados = ['Numero', 'Fecha', 'Cliente', 'Medio de pago', 'Total']

  // Generar las filas del CSV a partir de los datos de ventas
  const filas = ventas.map((venta) => {
    return [
      venta.numero || venta.id,
      venta.fecha,
      venta.cliente?.nombre || 'Consumidor Final',
      venta.medioPago,
      venta.totales.total,
    ].join(';')
  })

  // Unir encabezados y filas en un solo string CSV
  const contenidoCSV = [encabezados.join(';'), ...filas].join('\n')

  // Creo el archivo CSV y lo descargo
  const blob = new Blob(['\uFEFF' + contenidoCSV], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url

  // Si el nombre no termina en .csv, se lo agregamos
  const nombreFinal = nombreArchivo.endsWith('.csv')
    ? nombreArchivo
    : `${nombreArchivo}.csv`
  link.download = nombreFinal
  link.click()
  URL.revokeObjectURL(url)

  return contenidoCSV
}