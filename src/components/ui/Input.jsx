// Input.jsx
// Campo de entrada de texto reutilizable con etiqueta opcional y estilos consistentes.
// Se conecta con: components/ui/ui.css (estilos); exportado para cualquier componente de la app.

import './ui.css'

const Input = ({
  label,
  name,
  value,
  onChange,
  type = 'text',
  placeholder,
  required = false,
  className = '',
  ...props
}) => {
  return (
    <div className={`ui-input-wrapper ${className}`}>
      {label && (
        <label className="ui-input-label" htmlFor={name}>
          {label} {required && <span className="ui-input-requerido">*</span>}
        </label>
      )}
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="ui-input"
        {...props}
      />
    </div>
  )
}

export default Input

