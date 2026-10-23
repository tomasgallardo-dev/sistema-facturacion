// App.jsx
// Componente principal: inicializa la sesión, carga la empresa del usuario y define las rutas.
// Se conecta con: store/useAuthStore.js, store/useEmpresaStore.js, pages/*, components/layout/* y components/auth/ProtectedRoute.jsx.

import { useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/layout/Header'
import Sidebar from './components/layout/Sidebar'
import ProtectedRoute from './components/auth/ProtectedRoute'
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

  // Sin sesión → se muestra el layout (solo /login). Con sesión, esperamos
  // la empresa antes de abrir las páginas.
  const mostrarApp = !usuario || (empresa !== null && !empresaCargando)

  return (
    <BrowserRouter>
      <Header />

      {!mostrarApp && (
        <div className="app-layout">
          <main className="app-contenido">
            <div className="auth-loading">
              {empresaError
                ? `Error al preparar el negocio: ${empresaError}`
                : 'Cargando negocio...'}
            </div>
          </main>
        </div>
      )}

      {mostrarApp && (
        <div className="app-layout">
          <Sidebar />
          <main className="app-contenido">
            <Routes>
              <Route path="/login" element={<LoginPage />} />

              <Route
                path="/"
                element={
                  <ProtectedRoute>
                    <VentaPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/clientes"
                element={
                  <ProtectedRoute>
                    <ClientesPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/inventario"
                element={
                  <ProtectedRoute>
                    <InventarioPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/reportes"
                element={
                  <ProtectedRoute>
                    <ReportesPage />
                  </ProtectedRoute>
                }
              />
            </Routes>
          </main>
        </div>
      )}
    </BrowserRouter>
  )
}

export default App