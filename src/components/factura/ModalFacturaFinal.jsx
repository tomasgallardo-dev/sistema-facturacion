// ModalFacturaFinal.jsx
// Modal mostrado al terminar la venta: previsualiza y descarga el PDF de la factura generada.
// Se conecta con: components/factura/FacturaPDF.jsx (documento) y @react-pdf/renderer (vista y descarga).

import { PDFDownloadLink, PDFViewer } from "@react-pdf/renderer";
import FacturaPDF from "./FacturaPDF";
import "./ModalFacturaFinal.css";

const ModalFacturaFinal = ({ factura, onCerrar }) => {
  return (
    <div className="modal-overlay">
      <div className="modal-contenido">
        <div className="modal-header">
          <h2>Factura generada</h2>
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
            fileName={`factura-${factura.numero}.pdf`}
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