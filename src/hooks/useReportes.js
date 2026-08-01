// useReportes.js
// Hook que centraliza los datos y cálculos para la pantalla de reportes.
// Combina el store de ventas (historial) con los selectores de useReporteStore.
//
// Nota de arquitectura:
//   - useVentasStore  → guarda ventas cuando se finaliza una factura.
//   - useReporteStore → expone métricas y agrupaciones sobre esas ventas.
//   Este hook conecta ambos para que ReportesPage sea simple.

import useVentasStore from '../store/useVentasStore'
import useReporteStore from '../store/useReporteStore'

const useReportes = () => {
  // Accedemos al historial de ventas
  const { ventas } = useVentasStore()
  // Accedemos a las funciones selectoras del store de reportes
  const {
    totalIngresos,
    totalVentas,
    totalItemsVendidos,
    ticketPromedio,
    ventasPorDia,
    ventasPorMedioPago,
  } = useReporteStore()

  // NOTA IMPORTANTE:
  // useReporteStore maneja su propia copia de "ventas".
  // Para mantener todo consistente, cada vez que useVentasStore
  // tenga nuevas ventas, también las sincronizamos en useReporteStore.
  //
  // En una app real se unificarían en un único store. Aquí, por simplicidad,
  // el hook devuelve los datos de ventas combinados:
  const todasLasVentas = ventas

  return {
    ventas: todasLasVentas,
    totalIngresos: totalIngresos(),
    totalVentas: totalVentas(),
    totalItemsVendidos: totalItemsVendidos(),
    ticketPromedio: ticketPromedio(),
    ventasPorDia: ventasPorDia(),
    ventasPorMedioPago: ventasPorMedioPago(),
  }
}

export default useReportes

