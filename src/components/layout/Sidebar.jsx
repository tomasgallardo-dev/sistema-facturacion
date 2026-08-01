// Sidebar.jsx
// Barra lateral de navegación.
// Muestra los accesos rápidos a las secciones del sistema:
// Venta, Clientes, Inventario y Reportes.
// Usa NavLink de react-router-dom para resaltar la sección activa.

import { NavLink } from 'react-router-dom'
import './Sidebar.css'

// Definición de los enlaces de navegación
const enlaces = [
  { to: '/', icono: '🧾', label: 'Venta', end: true },
  { to: '/clientes', icono: '👥', label: 'Clientes' },
  { to: '/inventario', icono: '📦', label: 'Inventario' },
  { to: '/reportes', icono: '📊', label: 'Reportes' },
]

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <nav className="sidebar-nav">
        {enlaces.map((enlace) => (
          <NavLink
            key={enlace.to}
            to={enlace.to}
            end={enlace.end}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? 'activo' : ''}`
            }
          >
            <span className="sidebar-icono">{enlace.icono}</span>
            <span className="sidebar-label">{enlace.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <span>Sistema de Facturación</span>
        <span className="sidebar-version">v1.0.0</span>
      </div>
    </aside>
  )
}

export default Sidebar

