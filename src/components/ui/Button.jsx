// Button.jsx
// Botón reutilizable con variantes (primario, secundario, peligro, exito) y tamaños.
// Se conecta con: components/ui/ui.css (estilos); exportado para cualquier componente de la app.

import './ui.css'

const Button = ({
  children,
  variant = 'primario',
  size = 'mediano',
  onClick,
  disabled = false,
  type = 'button',
  className = '',
  ...props
}) => {
  // Construimos las clases del botón según variante y tamaño
  const clases = [
    'ui-btn',
    `ui-btn-${variant}`,
    `ui-btn-${size}`,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <button
      type={type}
      className={clases}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button

