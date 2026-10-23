// Modal.jsx
// Modal reutilizable: título, overlay clickeable para cerrar y contenido centrado.
// Se conecta con: components/ui/ui.css (estilos); exportado para cualquier componente de la app.

import './ui.css'

const Modal = ({ titulo, onCerrar, children, ancho = '500px' }) => {
  return (
    <div className="ui-modal-overlay" onClick={onCerrar}>
      <div
        className="ui-modal"
        style={{ maxWidth: ancho }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="ui-modal-header">
          <h3 className="ui-modal-titulo">{titulo}</h3>
          <button className="ui-modal-cerrar" onClick={onCerrar} aria-label="Cerrar">
            ✕
          </button>
        </div>

        <div className="ui-modal-body">{children}</div>
      </div>
    </div>
  )
}

export default Modal

