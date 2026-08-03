// ModalFacturaFinal.jsx
// Modal que se muestra al finalizar una venta.
// Recibe el objeto "factura" completo (con items, cliente, totales, numero...)
// y permite:
//   - Previsualizar el PDF generado.
//   - Descargar el PDF con el nombre de la factura.

import { PDFDownloadLink, PDFViewer } from "@react-pdf/renderer";
import FacturaPDF from "./FacturaPDF";
import "./ModalFacturaFinal.css";

const ModalFacturaFinal = ({ factura, onCerrar }) => {
  const { numero } = factura

  return (
    <div className="modal-overlay">
      <div className="modal-contenido">
        <div className="modal-header">
          <h2>Factura generada</h2>
          {/* Mostramos el número de factura generado */}
          <span className="modal-factura-numero">N° {numero}</span>
          <button className="modal-cerrar" onClick={onCerrar}>
            ✕
          </button>
        </div>

        <div className="modal-preview">
          <PDFViewer width="100%" height="100%" showToolbar={false}>
            <FacturaPDF factura={factura} />
          </PDFViewer>
        </div>

        <div className="modal-acciones">
          <button className="btn-cancelar" onClick={onCerrar}>
            Cerrar
          </button>
          <PDFDownloadLink
            document={<FacturaPDF factura={factura} />}
            fileName={`factura-${numero.replace('/', '-')}.pdf`}
            className="btn-descargar"
          >
            Descargar PDF
          </PDFDownloadLink>
        </div>
      </div>
    </div>
  );
};

export default ModalFacturaFinal;

