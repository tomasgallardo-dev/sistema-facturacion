import { NavLink, useNavigate } from 'react-router-dom'
import useAuthStore from '../../store/useAuthStore'
import useEmpresaStore from '../../store/useEmpresaStore'
import Icon from '../ui/Icon'
import './Sidebar.css'

const enlaces = [
  { to: '/', icono: 'venta', label: 'Venta', end: true },
  { to: '/clientes', icono: 'clientes', label: 'Clientes' },
  { to: '/inventario', icono: 'inventario', label: 'Inventario' },
  { to: '/reportes', icono: 'reportes', label: 'Reportes' },
]

const Sidebar = () => {
  const { usuario, cerrarSesion } = useAuthStore()
  const empresa = useEmpresaStore((s) => s.empresa)
  const navigate = useNavigate()

  const handleCerrarSesion = async () => {
    await cerrarSesion()
    navigate('/login', { replace: true })
  }

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <span className="sidebar-brand-mark">F</span>
        <div className="sidebar-brand-copy">
          <strong>Facturación</strong>
          <span>Control comercial</span>
        </div>
      </div>

      <span className="sidebar-section-label">Menú principal</span>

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
            <Icon className="sidebar-icono" name={enlace.icono} size={17} />
            <span className="sidebar-label">{enlace.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-user">
          <span className="sidebar-empresa">
            {empresa?.nombre || 'Mi comercio'}
          </span>
          {usuario && <span className="sidebar-usuario">{usuario.email}</span>}
        </div>

        <button className="sidebar-logout" onClick={handleCerrarSesion}>
          <Icon name="salir" size={14} />
          Cerrar sesión
        </button>

        <div className="sidebar-footer-meta">
          <span>Sistema de facturación</span>
          <span>v1.1.0</span>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
