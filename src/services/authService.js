// authService.js
// Capa de datos de autenticación; única que habla con supabase.auth.
// Se conecta con: lib/supabase.js (cliente) y store/useAuthStore.js (único consumidor).

import supabase from '../lib/supabase'

// Inicia sesión con email y password.
// Devuelve la sesión o tira un error con el mensaje de Supabase.
export const iniciarSesion = async (email, password) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })
  if (error) throw new Error(error.message)
  return data.session
}

// Crea una cuenta nueva (si tienen habilitado el "Sign up" en Supabase).
export const registrarUsuario = async (email, password) => {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  })
  if (error) throw new Error(error.message)
  return data.user
}

// Cierra la sesión.
export const cerrarSesion = async () => {
  const { error } = await supabase.auth.signOut()
  if (error) throw new Error(error.message)
}

// Devuelve la sesión actual (si hay una guardada, la recupera al recargar).
export const obtenerSesion = async () => {
  const { data, error } = await supabase.auth.getSession()
  if (error) throw new Error(error.message)
  return data.session
}

// Escucha cambios de autenticación (login, logout, expiración de token).
// Devuelve una función para dejar de escuchar (cleanup).
export const escucharCambiosSesion = (callback) => {
  const { data } = supabase.auth.onAuthStateChange((_evento, sesion) => {
    callback(sesion)
  })
  return data.subscription.unsubscribe
}