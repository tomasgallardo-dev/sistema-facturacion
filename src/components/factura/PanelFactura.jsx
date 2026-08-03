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
import useVentaStore from "../../../src/store/useVentaStore";
import useVentasStore from "../../../src/store/useVentasStore";
import useReporteStore from "../../../src/store/useReporteStore";
import useFactura from "../../../src/hooks/useFactura";
import useStock from "../../../src/hooks/useStock";
import calcularTotales from "../../../src/utils/calcularTotales";
import ItemFactura from "./ItemFactura";
import ModalFacturaFinal from "./ModalFacturaFinal";
import SelectorPago from "../venta/SelectorPago";
import "./PanelFactura.css";

const PanelFactura = () => {
  const { items, cliente, medioPago, setMedioPago, limpiarVenta } =
    useVentaStore();
  const { agregarVenta } = useVentasStore();
  const { agregarVenta: agregarVentaReporte } = useReporteStore();
  const { crearFactura } = useFactura();
  const { descontarStock } = useStock();

  const [mostrarModal, setMostrarModal] = useState(false);
  // Guardamos la factura generada para pasársela al modal
  const [facturaGenerada, setFacturaGenerada] = useState(null);

  // Calculamos los totales a partir de los items del carrito
  const totales = calcularTotales(items);

  const handleFinalizar = () => {
    // 1. Descontamos el stock de los productos vendidos
    descontarStock(items);

    // 2. Generamos el número de factura y armamos el objeto factura
    const factura = crearFactura({ items, cliente, totales, medioPago });

    // Armamos el objeto venta completo
    const venta = {
      id: Date.now(),
      fecha: new Date().toLocaleDateString("es-AR"),
      cliente: cliente,
      items: items,
      totales: totales,
      medioPago: medioPago,
      numero: factura.numero,
    };

    // 3. Guardamos la venta en el historial para los reportes
    agregarVenta(venta);
    // Sincronizamos también en el store de reportes
    agregarVentaReporte(venta);

    // 4. Guardamos la factura y abrimos el modal
    setFacturaGenerada(factura);
    setMostrarModal(true);
  };

  const handleCerrarModal = () => {
    setMostrarModal(false);
    setFacturaGenerada(null);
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

        {/* Selector de medio de pago */}
        <SelectorPago medioPago={medioPago} onCambio={setMedioPago} />

        <button
          className="btn-finalizar"
          disabled={items.length === 0}
          onClick={handleFinalizar}
        >
          Finalizar y generar factura
        </button>
      </div>

      {mostrarModal && facturaGenerada && (
        <ModalFacturaFinal
          factura={facturaGenerada}
          onCerrar={handleCerrarModal}
        />
      )}
    </div>
  );
};

export default PanelFactura;

