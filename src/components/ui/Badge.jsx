// Badge.jsx
// Etiqueta / insignia reutilizable.
// Variantes: "info" (azul), "exito" (verde), "alerta" (amarillo),
//            "peligro" (rojo), "neutro" (gris).

import './ui.css'

const Badge = ({ children, variant = 'neutro', className = '' }) => {
  const clases = ['ui-badge', `ui-badge-${variant}`, className]
    .filter(Boolean)
    .join(' ')

  return <span className={clases}>{children}</span>
}

export default Badge

