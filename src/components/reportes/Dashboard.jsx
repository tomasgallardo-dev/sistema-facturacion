// Dashboard.jsx
// Panel principal de reportes.
// Muestra tarjetas con métricas clave:
//   - Total de ingresos.
//   - Cantidad de ventas.
//   - Items vendidos.
//   - Ticket promedio.
// Además muestra el desglose por medio de pago.

import useVentasStore from '../../store/useVentasStore'
import './Dashboard.css'

const Dashboard = () => {
  const { ventas } = useVentasStore()
  // Obtenemos todas las métricas desde el hook de reportes
  const totalVentas = ventas.length

    const totalIngresos = ventas.reduce((acumulado, venta) => {
      return acumulado + venta.totales.total
    }, 0)

    const totalItems = ventas.reduce((acumulado, venta) => {
  const cantidadEnEstaVenta = venta.items.reduce(
    (acc, item) => acc + item.cantidad, 0
  )
  return acumulado + cantidadEnEstaVenta
}, 0)

  const ticketPromedio = totalVentas === 0 ? 0 : totalIngresos / totalVentas;

  return (
<div className="dashboard">
  <h2>Reportes del dia</h2>

  <div className="dashboard-cards">

    <div className="card-metrica">
      <span className="card-metrica-icon">💰</span>
      <div>
        <span className="card-metrica-valor">
          ${totalIngresos.toLocaleString('es-AR')}
        </span>
        <span className="card-metrica-etiqueta">Ingresos Totales</span>
      </div>
    </div>

    <div className="card-metrica">
      <span className="card-metrica-icon">🧾</span>
      <div>
        <span className="card-metrica-valor">{totalVentas}</span>
        <span className="card-metrica-etiqueta">Ventas Realizadas</span>
      </div>
    </div>

    <div className="card-metrica">
      <span className="card-metrica-icon">📦</span>
      <div>
        <span className="card-metrica-valor">{totalItems}</span>
        <span className="card-metrica-etiqueta">Items Vendidos</span>
      </div>
    </div>

    <div className="card-metrica">
      <span className="card-metrica-icon">📊</span>
      <div>
        <span className="card-metrica-valor">
          ${ticketPromedio.toLocaleString('es-AR')}
        </span>
        <span className="card-metrica-etiqueta">Ticket Promedio</span>
      </div>
    </div>
  </div>
</div>
  )
}

export default Dashboard