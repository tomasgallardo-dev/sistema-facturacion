// Dashboard.jsx
// Panel principal de reportes.
// Muestra tarjetas con métricas clave:
//   - Total de ingresos.
//   - Cantidad de ventas.
//   - Items vendidos.
//   - Ticket promedio.
// Además muestra el desglose por medio de pago.

import useVentasStore from "../../store/useVentasStore";
import "./Dashboard.css";
import { exportarVentasCSV } from "../../utils/exportarExcel";

const Dashboard = () => {
  const { ventas, limpiarVentas } = useVentasStore();

  const totalVentas = ventas.length;

  const totalIngresos = ventas.reduce((acumulado, venta) => {
    return acumulado + venta.totales.total;
  }, 0);

  const totalItems = ventas.reduce((acumulado, venta) => {
    const cantidadEnEstaVenta = venta.items.reduce(
      (acc, item) => acc + item.cantidad,
      0,
    );
    return acumulado + cantidadEnEstaVenta;
  }, 0);

  const ticketPromedio = totalVentas === 0 ? 0 : totalIngresos / totalVentas;

  const totalPorMedioPago = (medio) => {
    const ventasDeEseMedio = ventas.filter((v) => v.medioPago === medio);

    const total = ventasDeEseMedio.reduce((acc, v) => acc + v.totales.total, 0);
    const cantidad = ventasDeEseMedio.length;

    return { total, cantidad };
  };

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
              ${totalIngresos.toLocaleString("es-AR")}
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
              ${ticketPromedio.toLocaleString("es-AR")}
            </span>
            <span className="card-metrica-etiqueta">Ticket Promedio</span>
          </div>
        </div>
      </div>

      <div className="dashboard-medios-pago">
        <h3>Ventas por medio de pago</h3>

        <div className="medio-pago-item">
          <span>💵 Efectivo</span>
          <span>
            ${totalPorMedioPago("efectivo").total.toLocaleString("es-AR")}
          </span>
          <span>({totalPorMedioPago("efectivo").cantidad} ventas)</span>
        </div>

        <div className="medio-pago-item">
          <span>💳 Tarjeta</span>
          <span>
            ${totalPorMedioPago("tarjeta").total.toLocaleString("es-AR")}
          </span>
          <span>({totalPorMedioPago("tarjeta").cantidad} ventas)</span>
        </div>

        <div className="medio-pago-item">
          <span>🏦 Transferencia</span>
          <span>
            ${totalPorMedioPago("transferencia").total.toLocaleString("es-AR")}
          </span>
          <span>({totalPorMedioPago("transferencia").cantidad} ventas)</span>
        </div>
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
                <tr key={venta.id}>
                  <td>{venta.id}</td>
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
        <p>Total del dia: ${totalIngresos.toLocaleString("es-AR")}</p>
        <p>Ventas: {totalVentas}</p>
        <button onClick={handleCerrarCaja}>Cerrar caja</button>
        <button onClick={() => exportarVentasCSV(ventas)}>
          📊 Exportar a Excel
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
