import { useLocation } from 'react-router-dom'
import useEmpresaStore from '../../store/useEmpresaStore'
import './Header.css'

const titulos = {
  '/': 'Punto de venta',
  '/clientes': 'Clientes',
  '/inventario': 'Inventario',
  '/reportes': 'Reportes',
}

const Header = () => {
  const empresa = useEmpresaStore((s) => s.empresa)
  const { pathname } = useLocation()

  const hoy = new Date()
  const fecha = hoy.toLocaleDateString('es-AR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })

  return (
    <header className="header">
      <div className="header-title">
        <span className="header-eyebrow">Panel de gestión</span>
        <h1>{titulos[pathname] || 'Sistema de facturación'}</h1>
      </div>

      <div className="header-meta">
        <span className="header-empresa">
          {empresa?.nombre || 'Mi comercio'}
        </span>
        <span className="header-divider" aria-hidden="true" />
        <time className="header-fecha" dateTime={hoy.toISOString()}>
          {fecha}
        </time>
      </div>
    </header>
  )
}

export default Header
