// Sidebar.jsx
// Barra lateral de navegación con las secciones de la app y el cierre de sesión.
// Se conecta con: store/useAuthStore.js (usuario y logout) y react-router-dom (navegación).

import { NavLink, useNavigate } from 'react-router-dom'
import useAuthStore from '../../store/useAuthStore'
import './Sidebar.css'

const enlaces = [
  { to: '/', icono: '🧾', label: 'Venta', end: true },
  { to: '/clientes', icono: '👥', label: 'Clientes' },
  { to: '/inventario', icono: '📦', label: 'Inventario' },
  { to: '/reportes', icono: '📊', label: 'Reportes' },
]

const Sidebar = () => {
  const { usuario, cerrarSesion } = useAuthStore()
  const navigate = useNavigate()

  const handleCerrarSesion = async () => {
    await cerrarSesion()
    navigate('/login', { replace: true })
  }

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
        {usuario && <span className="sidebar-usuario">{usuario.email}</span>}
        <button className="sidebar-logout" onClick={handleCerrarSesion}>
          Cerrar sesión
        </button>
        <span>Sistema de Facturación</span>
        <span className="sidebar-version">v1.1.0</span>
      </div>
    </aside>
  )
}

export default Sidebar