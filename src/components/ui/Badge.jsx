// Badge.jsx
// Insignia/etiqueta reutilizable con variantes de color (info, exito, alerta, peligro, neutro).
// Se conecta con: components/ui/ui.css (estilos); exportado para cualquier componente de la app.

import './ui.css'

const Badge = ({ children, variant = 'neutro', className = '' }) => {
  const clases = ['ui-badge', `ui-badge-${variant}`, className]
    .filter(Boolean)
    .join(' ')

  return <span className={clases}>{children}</span>
}

export default Badge

