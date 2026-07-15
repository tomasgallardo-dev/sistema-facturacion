import { BrowserRouter, Routes, Route } from 'react-router-dom'
import VentaPage from './pages/VentaPage'
import ClientesPage from './pages/ClientesPage'
import InventarioPage from './pages/InventarioPage'
import ReportesPage from './pages/ReportesPage'
import Header from './components/layout/Header'

function App () {
    return (
        <BrowserRouter>
        <Header />
        <Routes>
            <Route path="/" element={<VentaPage/> } />
            <Route path="/clientes" element={<ClientesPage/> } />
            <Route path="/inventario" element={<InventarioPage/> } />
            <Route path="/reportes" element={<ReportesPage/> } />
        </Routes>
        </BrowserRouter>
    )
}

export default App