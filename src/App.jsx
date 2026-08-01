// App.jsx
// Componente principal de la aplicación.
// Configura el enrutador (react-router-dom) y el layout general:
//   - Header: barra superior con el logo y la navegación.
//   - Sidebar: barra lateral con accesos rápidos.
//   - Contenido: la página activa según la ruta.
//
// Rutas:
//   "/"           → VentaPage (pantalla principal de venta)
//   "/clientes"   → ClientesPage (gestión de clientes)
//   "/inventario" → InventarioPage (productos y proveedores)
//   "/reportes"   → ReportesPage (dashboard y métricas)

import { BrowserRouter, Routes, Route } from 'react-router-dom'
import VentaPage from './pages/VentaPage'
import ClientesPage from './pages/ClientesPage'
import InventarioPage from './pages/InventarioPage'
import ReportesPage from './pages/ReportesPage'
import Header from '../public/components/layout/Header'
import Sidebar from '../public/components/layout/Sidebar'
import './App.css'

function App () {
  return (
    <BrowserRouter>
      <Header />
      <div className="app-layout">
        <Sidebar />
        <main className="app-contenido">
          <Routes>
            <Route path="/" element={<VentaPage />} />
            <Route path="/clientes" element={<ClientesPage />} />
            <Route path="/inventario" element={<InventarioPage />} />
            <Route path="/reportes" element={<ReportesPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App

