// CierreCaja.jsx
// Resumen del día y cierre de caja: totales por medio de pago y ticket de cierre.
// Se conecta con: hooks/useReportes.js (datos calculados desde useVentasStore).

import { useState } from 'react'
import useReportes from '../../hooks/useReportes'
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
          El cierre quedó registrado. Las ventas siguen guardadas en el reporte.
        </p>
        <button
          className="btn-cerrar-caja"
          onClick={() => {
            setCajaCerrada(false)
            setResumen(null)
          }}
        >
          Nuevo cierre
        </button>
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

