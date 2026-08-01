// SelectorPago.jsx
// Componente para elegir el medio de pago de la venta.
// Opciones: Efectivo, Tarjeta, Transferencia.
// Recibe "medioPago" (valor actual) y "onCambio" (callback al cambiar).

import './SelectorPago.css'

// Lista de medios de pago disponibles
const MEDIOS = [
  { id: 'efectivo', label: '💵 Efectivo' },
  { id: 'tarjeta', label: '💳 Tarjeta' },
  { id: 'transferencia', label: '🏦 Transferencia' },
]

const SelectorPago = ({ medioPago, onCambio }) => {
  return (
    <div className="selector-pago">
      <span className="selector-pago-titulo">Medio de pago</span>

      <div className="selector-pago-opciones">
        {MEDIOS.map((medio) => (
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

