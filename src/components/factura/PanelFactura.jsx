// PanelFactura.jsx
// Panel derecho de la pantalla de venta.
// Muestra los items agregados, los totales calculados, el medio de pago
// y el botón para finalizar la venta generando la factura PDF.
//
// Al finalizar:
//   1. Se descuenta el stock de los productos vendidos.
//   2. Se genera el número de factura con useFactura.
//   3. Se guarda la venta en el historial (useVentasStore).
//   4. Se abre el modal con la factura generada.

import { useState } from "react";
import useCarritoStore from "../../store/useCarritoStore";
import useVentasStore from "../../store/useVentasStore";
import calcularTotales from "../../utils/calcularTotales";
import ItemFactura from "./ItemFactura";
import ModalFacturaFinal from "./ModalFacturaFinal";
import "./PanelFactura.css";

const PanelFactura = () => {
  const { items, cliente, medioPago, setMedioPago, limpiarVenta } = useCarritoStore();
  const { agregarVenta } = useVentasStore();
  const [mostrarModal, setMostrarModal] = useState(false);

  const totales = calcularTotales(items);

  const handleFinalizar = () => {
    agregarVenta({
      id: Date.now(),
      fecha: new Date().toLocaleDateString("es-AR"),
      cliente: cliente,
      items: items,
      totales: totales,
      medioPago: medioPago,
    });
    setMostrarModal(true);
  };

  const handleCerrarModal = () => {
    setMostrarModal(false);
    limpiarVenta();
  };

  return (
    <div className="panel-factura">
      <div className="panel-factura-header">
        <span>🧾 Factura</span>
      </div>

      <div className="panel-factura-items">
        {items.length === 0 ? (
          <div className="panel-factura-vacio">No hay productos agregados</div>
        ) : (
          items.map((item) => <ItemFactura key={item.id} item={item} />)
        )}
      </div>

      <div className="panel-factura-totales">
        <div className="total-row">
          <span>Subtotal</span>
          <span>${totales.subtotal.toLocaleString("es-AR")}</span>
        </div>
        <div className="total-row">
          <span>Descuento 10%</span>
          <span className="descuento">
            −${totales.descuento.toLocaleString("es-AR")}
          </span>
        </div>
        <div className="total-row">
          <span>IVA 21%</span>
          <span>${totales.iva.toLocaleString("es-AR")}</span>
        </div>
        <div className="total-row total-final">
          <span>Total</span>
          <span>${totales.total.toLocaleString("es-AR")}</span>
        </div>

        <div className="medio-pago-selector">
          <button
            className={`medio-pago-btn ${medioPago === "efectivo" ? "activo" : ""}`}
            onClick={() => setMedioPago("efectivo")}
          >
            💵 Efectivo
          </button>
          <button
            className={`medio-pago-btn ${medioPago === "tarjeta" ? "activo" : ""}`}
            onClick={() => setMedioPago("tarjeta")}
          >
            💳 Tarjeta
          </button>
          <button
            className={`medio-pago-btn ${medioPago === "transferencia" ? "activo" : ""}`}
            onClick={() => setMedioPago("transferencia")}
          >
            🏦 Transferencia
          </button>
        </div>

        <button
          className="btn-finalizar"
          disabled={items.length === 0}
          onClick={handleFinalizar}
        >
          Finalizar y generar factura
        </button>
      </div>

      {mostrarModal && (
        <ModalFacturaFinal
          items={items}
          cliente={cliente}
          totales={totales}
          medioPago={medioPago}
          onCerrar={handleCerrarModal}
        />
      )}
    </div>
  );
};

export default PanelFactura;