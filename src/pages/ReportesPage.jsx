// ReportesPage.jsx
// Página de reportes: dashboard de métricas, gráfico por día, cierre de caja y exportación a Excel.
// Se conecta con: store/useVentasStore.js (datos) y components/reportes/* (Dashboard, GraficoVentas, CierreCaja, ExportarExcel).

import { useEffect } from 'react'
import useVentasStore from '../store/useVentasStore'
import Dashboard from '../components/reportes/Dashboard'
import GraficoVentas from '../components/reportes/GraficoVentas'
import CierreCaja from '../components/reportes/CierreCaja'
import ExportarExcel from '../components/reportes/ExportarExcel'
import '../App.css'

const ReportesPage = () => {
  const { ventasPorDia, fetchVentasDB } = useVentasStore()

  useEffect(() => {
    // Los reportes se alimentan de las ventas guardadas en Supabase.
    fetchVentasDB()
  }, [fetchVentasDB])

  return (
    <div className="reportes-page">
      <Dashboard />
      <GraficoVentas datos={ventasPorDia()} />
      <CierreCaja />
      <ExportarExcel />
    </div>
  )
}

export default ReportesPage