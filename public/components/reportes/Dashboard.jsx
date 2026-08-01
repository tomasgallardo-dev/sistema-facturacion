// Dashboard.jsx
// Panel principal de reportes.
// Muestra tarjetas con métricas clave:
//   - Total de ingresos.
//   - Cantidad de ventas.
//   - Items vendidos.
//   - Ticket promedio.
// Además muestra el desglose por medio de pago.

import useReportes from '../../../src/hooks/useReportes'
import Badge from '../ui/Badge'
import './Dashboard.css'

// Etiquetas legibles para los medios de pago
const MEDIO_PAGO_LABELS = {
  efectivo: 'Efectivo',
  tarjeta: 'Tarjeta',
  transferencia: 'Transferencia',
}

const Dashboard = () => {
  // Obtenemos todas las métricas desde el hook de reportes
  const {
    ventas,
    totalIngresos,
    totalVentas,
    totalItemsVendidos,
    ticketPromedio,
    ventasPorMedioPago,
  } = useReportes()

  return (
    <div className="dashboard">
      <h2>Dashboard</h2>

      {/* Tarjetas de métricas principales */}
      <div className="dashboard-cards">
        <div className="card-metrica">
          <span className="card-metrica-icon">💰</span>
          <div>
            <span className="card-metrica-valor">
              ${totalIngresos.toLocaleString('es-AR')}
            </span>
            <span className="card-metrica-etiqueta">Ingresos totales</span>
          </div>
        </div>

        <div className="card-metrica">
          <span className="card-metrica-icon">🧾</span>
          <div>
            <span className="card-metrica-valor">{totalVentas}</span>
            <span className="card-metrica-etiqueta">Ventas realizadas</span>
          </div>
        </div>

        <div className="card-metrica">
          <span className="card-metrica-icon">📦</span>
          <div>
            <span className="card-metrica-valor">{totalItemsVendidos}</span>
            <span className="card-metrica-etiqueta">Items vendidos</span>
          </div>
        </div>

        <div className="card-metrica">
          <span className="card-metrica-icon">📊</span>
          <div>
            <span className="card-metrica-valor">
              ${ticketPromedio.toLocaleString('es-AR')}
            </span>
            <span className="card-metrica-etiqueta">Ticket promedio</span>
          </div>
        </div>
      </div>

      {/* Desglose por medio de pago */}
      <div className="dashboard-seccion">
        <h3>Ventas por medio de pago</h3>

        {ventas.length === 0 ? (
          <div className="dashboard-vacio">
            Todavía no hay ventas registradas.
          </div>
        ) : (
          <div className="dashboard-pagos">
            {ventasPorMedioPago.map((item) => (
              <div key={item.medioPago} className="pago-item">
                <div className="pago-item-info">
                  <span className="pago-item-nombre">
                    {MEDIO_PAGO_LABELS[item.medioPago] || item.medioPago}
                  </span>
                  <Badge variant="info">{item.cantidad} ventas</Badge>
                </div>
                <span className="pago-item-total">
                  ${item.total.toLocaleString('es-AR')}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Dashboard

