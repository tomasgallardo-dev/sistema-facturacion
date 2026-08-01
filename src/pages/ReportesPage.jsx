// ReportesPage.jsx
// Página de reportes.
// Muestra el dashboard con métricas, el gráfico de ventas por día,
// el cierre de caja y la exportación a Excel.

import Dashboard from '../../public/components/reportes/Dashboard'
import GraficoVentas from '../../public/components/reportes/GraficoVentas'
import CierreCaja from '../../public/components/reportes/CierreCaja'
import ExportarExcel from '../../public/components/reportes/ExportarExcel'
import useReportes from '../hooks/useReportes'
import './ReportesPage.css'

const ReportesPage = () => {
  const { ventasPorDia } = useReportes()

  return (
    <div className="reportes-page">
      <Dashboard />

      <GraficoVentas datos={ventasPorDia} />

      <div className="reportes-grid-inferior">
        <CierreCaja />
        <ExportarExcel />
      </div>
    </div>
  )
}

export default ReportesPage

