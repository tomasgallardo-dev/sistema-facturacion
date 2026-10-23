// LoginPage.jsx
// Pantalla de ingreso (login y creación de cuenta); redirige a la home si ya hay sesión.
// Se conecta con: store/useAuthStore.js (acciones de auth) y react-router-dom (Navigate).

import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import useAuthStore from '../store/useAuthStore'
import './LoginPage.css'

const LoginPage = () => {
  const { usuario, iniciarSesion, registrarUsuario, cargando, error } = useAuthStore()
  const navigate = useNavigate()

  const [modoRegistro, setModoRegistro] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  // Si ya está logueado, no mostramos el login: lo mandamos a la home
  if (usuario) {
    return <Navigate to="/" replace />
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!email.trim() || !password) return

    if (modoRegistro) {
      // Con signUp la sesión puede no iniciarse automáticamente según
      // la config de Supabase (confirmación por email). Mostramos el resultado.
      await registrarUsuario(email, password)
      return
    }

    const exito = await iniciarSesion(email, password)
    if (exito) navigate('/', { replace: true })
  }

  return (
    <div className="login-page">
      <div className="login-frame">
        <section className="login-intro">
          <span className="login-overline">Gestión comercial</span>
          <h1>Menos ruido. Más control.</h1>
          <p>
            Ventas, inventario y reportes en una experiencia simple, ordenada
            y lista para tu comercio.
          </p>
          <span className="login-rule" aria-hidden="true" />
          <span className="login-intro-meta">
            Facturación · Stock · Reportes
          </span>
        </section>

        <section className="login-card">
          <div className="login-logo">
            <span className="login-mark">F</span>
            <h1>Sistema de facturación</h1>
          </div>

          <h2>{modoRegistro ? 'Crear cuenta' : 'Iniciar sesión'}</h2>

          <form onSubmit={handleSubmit} className="login-form">
            <div className="form-campo">
              <label>Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tucorreo@comercio.com.ar"
                autoFocus
                required
              />
            </div>

            <div className="form-campo">
              <label>Contraseña</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
              />
            </div>

            {error && <div className="login-error">{error}</div>}

            <button
              type="submit"
              className="btn-confirmar"
              disabled={cargando}
            >
              {cargando
                ? 'Procesando...'
                : modoRegistro
                ? 'Crear cuenta'
                : 'Ingresar'}
            </button>
          </form>

          <button
            className="login-toggle"
            onClick={() => setModoRegistro((m) => !m)}
          >
            {modoRegistro
              ? 'Ya tengo cuenta, quiero ingresar'
              : '¿No tenés cuenta? Creá una'}
          </button>
        </section>
      </div>
    </div>
  )
}

export default LoginPage