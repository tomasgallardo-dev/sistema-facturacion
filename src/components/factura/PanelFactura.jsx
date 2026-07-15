import { useState } from "react";
import useVentaStore from "../../store/useVentaStore";
import calcularTotales from "../../utils/calcularTotales";
import ItemFactura from "./ItemFactura";
import ModalFacturaFinal from "./ModalFacturaFinal";
import "./PanelFactura.css";

const PanelFactura = () => {
  const { items, cliente, limpiarVenta } = useVentaStore();
  const [mostrarModal, setMostrarModal] = useState(false);

  const totales = calcularTotales(items);

  const handleFinalizar = () => {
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
          onCerrar={handleCerrarModal}
        />
      )}
    </div>
  );
};

export default PanelFactura;