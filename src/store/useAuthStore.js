// useAuthStore.js
// Store Zustand de autenticación: sesión actual, estado de carga y errores.
// Se conecta con: services/authService.js (login, registro, sesión y suscripción a cambios).

import { create } from 'zustand'
import {
  iniciarSesion,
  registrarUsuario,
  cerrarSesion,
  obtenerSesion,
  escucharCambiosSesion,
} from '../services/authService'

const useAuthStore = create((set) => ({
  // Usuario autenticado (null si no hay sesión)
  usuario: null,
  // true cuando ya sabemos si había sesión o no (después del primer chequeo)
  sesionInicializada: false,
  // Estados de UI
  cargando: false,
  error: null,

  // Se llama UNA vez al montar la app.
  // 1. Recupera la sesión guardada (persiste al recargar).
  // 2. Se suscribe a los cambios de sesión (login/logout/expiración).
  // Devuelve el cleanup para dejar de escuchar.
  inicializarSesion: () => {
    obtenerSesion()
      .then((sesion) => {
        set({ usuario: sesion?.user ?? null })
      })
      .catch((e) => set({ error: e.message }))
      .finally(() => set({ sesionInicializada: true }))

    return escucharCambiosSesion((sesion) => {
      set({ usuario: sesion?.user ?? null })
    })
  },

  // Login: email + password
  iniciarSesion: async (email, password) => {
    set({ cargando: true, error: null })
    try {
      const sesion = await iniciarSesion(email, password)
      set({ usuario: sesion?.user ?? null })
      return sesion
    } catch (error) {
      set({ error: error.message })
      return null
    } finally {
      set({ cargando: false })
    }
  },

  // Registro de una cuenta nueva
  registrarUsuario: async (email, password) => {
    set({ cargando: true, error: null })
    try {
      const user = await registrarUsuario(email, password)
      return user
    } catch (error) {
      set({ error: error.message })
      return null
    } finally {
      set({ cargando: false })
    }
  },

  // Cerrar sesión
  cerrarSesion: async () => {
    set({ cargando: true, error: null })
    try {
      await cerrarSesion()
      set({ usuario: null })
    } catch (error) {
      set({ error: error.message })
    } finally {
      set({ cargando: false })
    }
  },
}))

export default useAuthStore