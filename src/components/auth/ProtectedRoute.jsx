// ProtectedRoute.jsx
// Guarda de rutas privadas: muestra loading, redirige a /login sin sesión o renderiza la página.
// Se conecta con: store/useAuthStore.js (usuario y sesión inicializada) y react-router-dom (Navigate).

import { Navigate } from 'react-router-dom'
import useAuthStore from '../../store/useAuthStore'

const ProtectedRoute = ({ children }) => {
  const { usuario, sesionInicializada } = useAuthStore()

  // La app todavía no sabe si hay sesión (recién arranca) → loading
  if (!sesionInicializada) {
    return <div className="auth-loading">Cargando...</div>
  }

  // No hay sesión → al login
  if (!usuario) {
    return <Navigate to="/login" replace />
  }

  // Hay sesión → mostramos la página protegida
  return children
}

export default ProtectedRoute