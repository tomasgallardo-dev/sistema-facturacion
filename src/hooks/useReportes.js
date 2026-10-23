// useReportes.js
// Hook que calcula las métricas del día desde useVentasStore (fuente única).
// Se conecta con: store/useVentasStore.js y components/reportes/* (consumidores).

import useVentasStore from '../store/useVentasStore'

const useReportes = () => {
  const ventasDelDia = useVentasStore((s) => s.ventasDelDia)
  const totalIngresos = useVentasStore((s) => s.totalIngresos)
  const totalVentas = useVentasStore((s) => s.totalVentas)
  const totalItemsVendidos = useVentasStore((s) => s.totalItemsVendidos)
  const ticketPromedio = useVentasStore((s) => s.ticketPromedio)
  const ventasPorDia = useVentasStore((s) => s.ventasPorDia)
  const ventasPorMedioPago = useVentasStore((s) => s.ventasPorMedioPago)

  const ventas = ventasDelDia()

  return {
    ventas,
    totalIngresos: totalIngresos(ventas),
    totalVentas: totalVentas(ventas),
    totalItemsVendidos: totalItemsVendidos(ventas),
    ticketPromedio: ticketPromedio(ventas),
    ventasPorDia: ventasPorDia(),
    ventasPorMedioPago: ventasPorMedioPago(ventas),
  }
}

export default useReportes