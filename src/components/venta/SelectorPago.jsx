// SelectorPago.jsx
// Permite elegir el medio de pago de la venta en curso (botones de opciones).
// Se conecta con: lib/config.js (medios disponibles) y components/venta/PanelFactura.jsx (padre que lo usa).

import CONFIG from '../../lib/config'
import './SelectorPago.css'

const SelectorPago = ({ medioPago, onCambio }) => {
  return (
    <div className="selector-pago">
      <span className="selector-pago-titulo">Medio de pago</span>

      <div className="selector-pago-opciones">
        {CONFIG.mediosPago.map((medio) => (
          <button
            key={medio.id}
            type="button"
            className={`selector-pago-btn ${
              medioPago === medio.id ? 'activo' : ''
            }`}
            onClick={() => onCambio(medio.id)}
          >
            {medio.label}
          </button>
        ))}
      </div>
    </div>
  )
}

export default SelectorPago