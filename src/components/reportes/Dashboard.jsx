// Dashboard.jsx
// Panel de reportes: métricas del día, desglose por medio de pago y últimas ventas.
// Se conecta con: hooks/useReportes.js (datos del día) y lib/config.js (medios de pago).

import useReportes from "../../hooks/useReportes";
import CONFIG from "../../lib/config";
import "./Dashboard.css";

const Dashboard = () => {
  const {
    ventas,
    totalIngresos,
    totalVentas,
    totalItemsVendidos,
    ticketPromedio,
    ventasPorMedioPago,
  } = useReportes();

  const totalPorMedio = (medio) =>
    ventasPorMedioPago.find((r) => r.medioPago === medio) || {
      total: 0,
      cantidad: 0,
    };

  return (
    <div className="dashboard">
      <h2>Reportes del día</h2>

      <div className="dashboard-cards">
        <div className="card-metrica">
          <span className="card-metrica-icon">01</span>
          <div>
            <span className="card-metrica-valor">
              ${totalIngresos.toLocaleString("es-AR")}
            </span>
            <span className="card-metrica-etiqueta">Ingresos Totales</span>
          </div>
        </div>

        <div className="card-metrica">
          <span className="card-metrica-icon">02</span>
          <div>
            <span className="card-metrica-valor">{totalVentas}</span>
            <span className="card-metrica-etiqueta">Ventas Realizadas</span>
          </div>
        </div>

        <div className="card-metrica">
          <span className="card-metrica-icon">03</span>
          <div>
            <span className="card-metrica-valor">{totalItemsVendidos}</span>
            <span className="card-metrica-etiqueta">Items Vendidos</span>
          </div>
        </div>

        <div className="card-metrica">
          <span className="card-metrica-icon">04</span>
          <div>
            <span className="card-metrica-valor">
              ${ticketPromedio.toLocaleString("es-AR")}
            </span>
            <span className="card-metrica-etiqueta">Ticket Promedio</span>
          </div>
        </div>
      </div>

      <div className="dashboard-medios-pago">
        <h3>Ventas por medio de pago</h3>

        {CONFIG.mediosPago.map((medio) => {
          const resumen = totalPorMedio(medio.id);
          return (
            <div key={medio.id} className="medio-pago-item">
              <span>{medio.label}</span>
              <span>${resumen.total.toLocaleString("es-AR")}</span>
              <span>({resumen.cantidad} ventas)</span>
            </div>
          );
        })}
      </div>

      <div className="dashboard-ventas">
        <h3>Ventas del día</h3>

        {ventas.length === 0 ? (
          <div>No hay ventas registradas todavía</div>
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
    </div>
  );
};

export default Dashboard;
