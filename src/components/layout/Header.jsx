// Header.jsx
// Barra superior con el branding y el nombre de la empresa logueada.
// Se conecta con: store/useEmpresaStore.js (nombre del comercio).

import useEmpresaStore from '../../store/useEmpresaStore'
import './Header.css'

const Header = () => {
    const empresa = useEmpresaStore((s) => s.empresa)

    return (
        <header className="header">
            <div className="header-logo">
                <span>🧾</span>
                <h1>{empresa?.nombre || 'Sistema de Facturacion'}</h1>
            </div>
        </header>
    )
}

export default Header