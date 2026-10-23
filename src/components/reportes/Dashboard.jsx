// Dashboard.jsx
// Panel de reportes: métricas del día, desglose por medio de pago, listado de ventas y cierre de caja.
// Se conecta con: store/useVentasStore.js (todas las métricas) y lib/config.js (medios de pago).

import useVentasStore from "../../store/useVentasStore";
import CONFIG from "../../lib/config";
import "./Dashboard.css";

const Dashboard = () => {
  const {
    ventas,
    limpiarVentas,
    totalIngresos,
    totalVentas,
    totalItemsVendidos,
    ticketPromedio,
    ventasPorMedioPago,
  } = useVentasStore();

  const porMedio = ventasPorMedioPago();
  const totalPorMedio = (medio) =>
    porMedio.find((r) => r.medioPago === medio) || { total: 0, cantidad: 0 };

  const handleCerrarCaja = () => {
    const confirmar = window.confirm(
      "¿Seguro que querés cerrar la caja? Se borrará el historial de ventas.",
    );
    if (confirmar) {
      limpiarVentas();
    }
  };

  return (
    <div className="dashboard">
      <h2>Reportes del dia</h2>

      <div className="dashboard-cards">
        <div className="card-metrica">
          <span className="card-metrica-icon">💰</span>
          <div>
            <span className="card-metrica-valor">
              ${totalIngresos().toLocaleString("es-AR")}
            </span>
            <span className="card-metrica-etiqueta">Ingresos Totales</span>
          </div>
        </div>

        <div className="card-metrica">
          <span className="card-metrica-icon">🧾</span>
          <div>
            <span className="card-metrica-valor">{totalVentas()}</span>
            <span className="card-metrica-etiqueta">Ventas Realizadas</span>
          </div>
        </div>

        <div className="card-metrica">
          <span className="card-metrica-icon">📦</span>
          <div>
            <span className="card-metrica-valor">{totalItemsVendidos()}</span>
            <span className="card-metrica-etiqueta">Items Vendidos</span>
          </div>
        </div>

        <div className="card-metrica">
          <span className="card-metrica-icon">📊</span>
          <div>
            <span className="card-metrica-valor">
              ${ticketPromedio().toLocaleString("es-AR")}
            </span>
            <span className="card-metrica-etiqueta">Ticket Promedio</span>
          </div>
        </div>
      </div>

      <div className="dashboard-medios-pago">
        <h3>Ventas por medio de pago</h3>

        {CONFIG.mediosPago.map((medio) => {
          const resumen = totalPorMedio(medio.id)
          return (
            <div key={medio.id} className="medio-pago-item">
              <span>{medio.label}</span>
              <span>${resumen.total.toLocaleString("es-AR")}</span>
              <span>({resumen.cantidad} ventas)</span>
            </div>
          )
        })}
      </div>

      <div className="dashboard-ventas">
        <h3>Ventas del día</h3>

        {ventas.length === 0 ? (
          <div>No hay ventas registradas todavia</div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>N°</th>
                <th>Fecha</th>
                <th>Cliente</th>
                <th>Items</th>
                <th>Medio de pago</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {ventas.map((venta) => (
                <tr key={venta.numero || venta.id}>
                  <td>{venta.numero || venta.id}</td>
                  <td>{venta.fecha}</td>
                  <td>{venta.cliente?.nombre || "Consumidor Final"}</td>
                  <td>{venta.items.length}</td>
                  <td>{venta.medioPago}</td>
                  <td>${venta.totales.total.toLocaleString("es-AR")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div className="cierre-caja">
        <h3>Cierre de Caja</h3>
        <p>Total del dia: ${totalIngresos().toLocaleString("es-AR")}</p>
        <p>Ventas: {totalVentas()}</p>
        <button onClick={handleCerrarCaja}>Cerrar caja</button>
      </div>
    </div>
  );
};

export default Dashboard;