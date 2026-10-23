// useReportes.js
// Hook que calcula las métricas del día leyendo todo de useVentasStore (fuente única).
// Se conecta con: store/useVentasStore.js y components/reportes/CierreCaja.jsx (consumidor).

import useVentasStore from '../store/useVentasStore'

const useReportes = () => {
  const { ventas, ...selectores } = useVentasStore()

  return {
    ventas,
    totalIngresos: selectores.totalIngresos(),
    totalVentas: selectores.totalVentas(),
    totalItemsVendidos: selectores.totalItemsVendidos(),
    ticketPromedio: selectores.ticketPromedio(),
    ventasPorDia: selectores.ventasPorDia(),
    ventasPorMedioPago: selectores.ventasPorMedioPago(),
  }
}

export default useReportes