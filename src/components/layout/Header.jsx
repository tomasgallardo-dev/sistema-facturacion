import { NavLink } from "react-router-dom";
import './Header.css'

const Header = () => {
    return (
        <header className="header">
            <div className="header-logo">
                <span>🧾</span>
                <h1>Sistema de Facturacion</h1>
            </div>

            <nav className="header-nav">
                <NavLink to="/" end>Venta</NavLink>
                <NavLink to="/clientes">Clientes</NavLink> 
                <NavLink to="/inventario">Inventario</NavLink> 
                <NavLink to="/reportes">Reportes</NavLink> 
            </nav>
        </header>
    )
}

export default Header;