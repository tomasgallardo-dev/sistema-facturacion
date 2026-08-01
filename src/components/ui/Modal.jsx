// Modal.jsx
// Modal reutilizable para toda la aplicación.
// Recibe:
//   - titulo: título del modal.
//   - onCerrar: función que se ejecuta al cerrar.
//   - children: contenido del modal.
//   - ancho: ancho máximo opcional (ej: "500px").
// Renderiza un overlay y el contenido centrado.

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

