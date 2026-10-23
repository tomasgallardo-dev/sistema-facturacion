// useClienteStore.js
// Store Zustand de clientes: catálogo maestro con CRUD delegado a los servicios.
// Se conecta con: services/clienteService.js (Supabase) y store/useEmpresaStore.js (empresa_id).

import { create } from 'zustand'
import useEmpresaStore from './useEmpresaStore'
import {
  fetchClientes,
  crearCliente,
  actualizarCliente,
  eliminarCliente,
} from '../services/clienteService'

const useClienteStore = create((set) => ({
  // Estado
  clientes: [],
  cargando: false,
  error: null,

  // Fetch
  fetchClientes: async () => {
    set({ cargando: true, error: null })
    try {
      const data = await fetchClientes()
      set({ clientes: data })
    } catch (error) {
      set({ error: error.message })
    } finally {
      set({ cargando: false })
    }
  },

  // Agregar cliente nuevo
  agregarCliente: async (cliente) => {
    try {
      const empresa_id = useEmpresaStore.getState().empresa?.id
      const nuevo = await crearCliente({ ...cliente, empresa_id })
      set((state) => ({ clientes: [...state.clientes, nuevo] }))
      return nuevo
    } catch (error) {
      set({ error: error.message })
      return null
    }
  },

  // Editar un cliente existente
  editarCliente: async (id, datos) => {
    try {
      const actualizado = await actualizarCliente(id, datos)
      set((state) => ({
        clientes: state.clientes.map((c) =>
          c.id === id ? { ...c, ...actualizado } : c
        ),
      }))
      return actualizado
    } catch (error) {
      set({ error: error.message })
      return null
    }
  },

  // Eliminar un cliente
  eliminarCliente: async (id) => {
    try {
      await eliminarCliente(id)
      set((state) => ({
        clientes: state.clientes.filter((c) => c.id !== id),
      }))
    } catch (error) {
      set({ error: error.message })
      return null
    }
  },
}))

export default useClienteStore