// App.jsx
// Componente principal: inicializa la sesión, carga la empresa del usuario y define las rutas.
// Se conecta con: store/useAuthStore.js, store/useEmpresaStore.js, pages/* y components/layout/*.

import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Header from './components/layout/Header'
import Sidebar from './components/layout/Sidebar'
import LoginPage from './pages/LoginPage'
import VentaPage from './pages/VentaPage'
import ClientesPage from './pages/ClientesPage'
import InventarioPage from './pages/InventarioPage'
import ReportesPage from './pages/ReportesPage'
import useAuthStore from './store/useAuthStore'
import useEmpresaStore from './store/useEmpresaStore'
import './App.css'

const App = () => {
  const inicializarSesion = useAuthStore((s) => s.inicializarSesion)
  const usuario = useAuthStore((s) => s.usuario)
  const sesionInicializada = useAuthStore((s) => s.sesionInicializada)

  const empresa = useEmpresaStore((s) => s.empresa)
  const empresaCargando = useEmpresaStore((s) => s.cargando)
  const empresaError = useEmpresaStore((s) => s.error)
  const cargarEmpresa = useEmpresaStore((s) => s.cargarEmpresa)

  useEffect(() => {
    // Al montar: recupera sesión guardada y escucha cambios de auth.
    return inicializarSesion()
  }, [inicializarSesion])

  useEffect(() => {
    // Con usuario logueado, garantizamos que exista SU empresa en la DB.
    if (sesionInicializada && usuario && !empresa && !empresaCargando && !empresaError) {
      cargarEmpresa()
    }
  }, [sesionInicializada, usuario, empresa, empresaCargando, empresaError, cargarEmpresa])

  // Mientras se resuelve la sesión, no se monta ningún layout privado.
  if (!sesionInicializada) {
    return (
      <div className="app-loading-full">
        <div className="auth-loading">Cargando...</div>
      </div>
    )
  }

  // Sin sesión solo existe el login: el shell privado no se monta.
  if (!usuario) {
    return (
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    )
  }

  // Con sesión pero sin empresa todavía, mostramos una pantalla de carga.
  if (!empresa) {
    return (
      <div className="app-loading-full">
        <div className="auth-loading">
          <p>
            {empresaError
              ? `Error al preparar el negocio: ${empresaError}`
              : 'Cargando negocio...'}
          </p>
          {empresaError && (
            <button className="auth-retry" onClick={cargarEmpresa}>
              Reintentar
            </button>
          )}
        </div>
      </div>
    )
  }

  return (
    <BrowserRouter>
      <div className="app-shell">
        <Header />
        <div className="app-layout">
          <Sidebar />
          <main className="app-contenido">
            <Routes>
              <Route path="/" element={<VentaPage />} />
              <Route path="/clientes" element={<ClientesPage />} />
              <Route path="/inventario" element={<InventarioPage />} />
              <Route path="/reportes" element={<ReportesPage />} />
              <Route path="/login" element={<Navigate to="/" replace />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  )
}

export default App