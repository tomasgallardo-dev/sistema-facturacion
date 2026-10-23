// useEmpresaStore.js
// Store Zustand de la empresa del usuario logueado (configuración viva del comercio).
// Se conecta con: services/empresaService.js (obtener o actualizar la empresa en Supabase).

import { create } from 'zustand'
import {
  obtenerOCrearEmpresa,
  actualizarEmpresa,
} from '../services/empresaService'

const useEmpresaStore = create((set, get) => ({
  // Empresa del usuario (null mientras carga / si no hay sesión)
  empresa: null,
  cargando: false,
  error: null,

  // Carga la empresa del usuario logueado (la crea si no existe).
  cargarEmpresa: async () => {
    set({ cargando: true, error: null })
    try {
      const empresa = await obtenerOCrearEmpresa()
      set({ empresa })
      return empresa
    } catch (error) {
      set({ error: error.message })
      return null
    } finally {
      set({ cargando: false })
    }
  },

  // Guarda los cambios de la empresa (configuración del negocio).
  editarEmpresa: async (datos) => {
    const empresa = get().empresa
    if (!empresa) return null
    try {
      const actualizada = await actualizarEmpresa(empresa.id, datos)
      set({ empresa: actualizada })
      return actualizada
    } catch (error) {
      set({ error: error.message })
      return null
    }
  },
}))

export default useEmpresaStore