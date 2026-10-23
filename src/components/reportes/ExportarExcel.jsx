// ExportarExcel.jsx
// Botón para exportar el historial de ventas a un archivo CSV compatible con Excel.
// Se conecta con: store/useVentasStore.js (ventas) y utils/exportarExcel.js (genera y descarga el CSV).

import useVentasStore from '../../store/useVentasStore'
import { exportarVentasCSV } from '../../utils/exportarExcel'
import './ExportarExcel.css'

const ExportarExcel = () => {
  const { ventas } = useVentasStore()

  // Genera el nombre del archivo con la fecha actual
  const generarNombreArchivo = () => {
    const hoy = new Date()
    const fecha = `${hoy.getFullYear()}-${String(hoy.getMonth() + 1).padStart(2, '0')}-${String(hoy.getDate()).padStart(2, '0')}`
    return `ventas-${fecha}`
  }

  const handleExportar = () => {
    if (ventas.length === 0) {
      alert('No hay ventas para exportar.')
      return
    }
    exportarVentasCSV(ventas, generarNombreArchivo())
  }

  return (
    <div className="exportar-excel">
      <div className="exportar-info">
        <span className="exportar-icono">XLSX</span>
        <div>
          <h3>Exportar ventas</h3>
          <p>
            {ventas.length === 0
              ? 'Aún no hay ventas para exportar.'
              : `Hay ${ventas.length} venta${ventas.length !== 1 ? 's' : ''} listas para exportar.`}
          </p>
        </div>
      </div>

      <button
        className="btn-exportar"
        onClick={handleExportar}
        disabled={ventas.length === 0}
      >
        Descargar Excel (CSV)
      </button>
    </div>
  )
}

export default ExportarExcel

