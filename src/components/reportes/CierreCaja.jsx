// CierreCaja.jsx
// Componente de cierre de caja.
// Muestra un resumen del día:
//   - Total de ingresos por medio de pago.
//   - Total general de ventas.
//   - Botón para "cerrar la caja" (reinicia el contador y muestra resumen).

import { useState } from 'react'
import useReportes from '../../../src/hooks/useReportes'
import './CierreCaja.css'

// Etiquetas legibles para los medios de pago
const MEDIO_PAGO_LABELS = {
  efectivo: 'Efectivo',
  tarjeta: 'Tarjeta',
  transferencia: 'Transferencia',
}

const CierreCaja = () => {
  const { ventas, totalIngresos, totalVentas, ventasPorMedioPago } = useReportes()

  // Estado para saber si la caja ya fue cerrada
  const [cajaCerrada, setCajaCerrada] = useState(false)
  // Guardamos el resumen al momento del cierre
  const [resumen, setResumen] = useState(null)

  // Fecha actual formateada
  const fechaHoy = new Date().toLocaleDateString('es-AR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  })

  const handleCerrarCaja = () => {
    // Guardamos el resumen actual antes de "cerrar"
    setResumen({
      fecha: fechaHoy,
      totalVentas,
      totalIngresos,
      ventasPorMedioPago,
    })
    setCajaCerrada(true)
  }

  // Si ya se cerró la caja, mostramos el ticket resumen
  if (cajaCerrada && resumen) {
    return (
      <div className="cierre-caja">
        <h3>🧾 Cierre de caja</h3>
        <div className="cierre-ticket">
          <h4>Resumen del día</h4>
          <p className="cierre-fecha">{resumen.fecha}</p>

          <div className="cierre-linea">
            <span>Ventas realizadas</span>
            <span>{resumen.totalVentas}</span>
          </div>

          {resumen.ventasPorMedioPago.map((item) => (
            <div key={item.medioPago} className="cierre-linea">
              <span>{MEDIO_PAGO_LABELS[item.medioPago] || item.medioPago}</span>
              <span>${item.total.toLocaleString('es-AR')}</span>
            </div>
          ))}

          <div className="cierre-linea cierre-total">
            <span>TOTAL</span>
            <span>${resumen.totalIngresos.toLocaleString('es-AR')}</span>
          </div>
        </div>

        <p className="cierre-aviso">
          La caja ya fue cerrada. Reiniciá la aplicación para empezar un día nuevo.
        </p>
      </div>
    )
  }

  // Si no hay ventas, mostramos mensaje
  if (ventas.length === 0) {
    return (
      <div className="cierre-caja">
        <h3>🧾 Cierre de caja</h3>
        <div className="cierre-vacio">
          Todavía no hay ventas registradas en el día.
        </div>
      </div>
    )
  }

  // Vista normal con resumen del día y botón de cierre
  return (
    <div className="cierre-caja">
      <h3>🧾 Cierre de caja</h3>

      <div className="cierre-resumen">
        <p className="cierre-fecha">{fechaHoy}</p>

        <div className="cierre-linea">
          <span>Ventas realizadas</span>
          <span>{totalVentas}</span>
        </div>

        {ventasPorMedioPago.map((item) => (
          <div key={item.medioPago} className="cierre-linea">
            <span>{MEDIO_PAGO_LABELS[item.medioPago] || item.medioPago}</span>
            <span>${item.total.toLocaleString('es-AR')}</span>
          </div>
        ))}

        <div className="cierre-linea cierre-total">
          <span>TOTAL</span>
          <span>${totalIngresos.toLocaleString('es-AR')}</span>
        </div>
      </div>

      <button className="btn-cerrar-caja" onClick={handleCerrarCaja}>
        Cerrar caja
      </button>
    </div>
  )
}

export default CierreCaja

