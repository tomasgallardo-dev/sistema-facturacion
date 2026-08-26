export const exportarVentasCSV = (ventas) => {
  const encabezados = ['Numero', 'Fecha', 'Cliente', 'Medio de pago', 'Total']
  // Generar las filas del CSV a partir de los datos de ventas
  const filas = ventas.map((venta) => {
    return [
      venta.id,
      venta.fecha,
      venta.cliente?.nombre || 'Consumidor Final',
      venta.medioPago,
      venta.totales.total
    ].join(';')
  })
  // Unir encabezados y filas en un solo string CSV
  const contenidoCSV = [encabezados.join(';'), ...filas].join('\n')

  // Creo el archivo CSV y lo descargo
  const blob = new Blob(['\uFEFF' + contenidoCSV], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = 'ventas.csv'
  link.click()
  
  return contenidoCSV
}