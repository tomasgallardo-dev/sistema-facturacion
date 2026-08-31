// useClienteStore.js
// Store de clientes con Zustand + Supabase.
// Maneja el catálogo/maestro de clientes (alta, baja, modificación).
//
// Diferencia con useCarritoStore:
//   - useCarritoStore → cliente seleccionado para la venta ACTUAL.
//   - useClienteStore → el catálogo completo de clientes.

import { create } from 'zustand'
import supabase from '../lib/supabase'

const useClienteStore = create((set) => ({
  clientes: [],

  // Traer todos los clientes desde Supabase
  fetchClientes: async () => {
    const { data, error } = await supabase.from('clientes').select('*')
    if (error) {
      console.error('Error al traer clientes:', error)
      return
    }
    set({ clientes: data })
  },

  // Agregar un cliente nuevo
  agregarCliente: async (cliente) => {
    const { data, error } = await supabase.from('clientes').insert([cliente]).select()
    if (error) {
      console.error('Error al agregar cliente:', error)
      return
    }
    set((state) => ({
      clientes: [...state.clientes, data[0]],
    }))
    return data [0]
  },

  // Editar un cliente existente
  editarCliente: async (id, datos) => {
    const { data, error } = await supabase.from('clientes').update(datos).eq('id', id).select()
    if (error) {
      console.error('Error al editar cliente:', error)
      return
    }
    set((state) => ({
      clientes: state.clientes.map((c) => (c.id === id ? { ...c, ...data[0] } : c)),
    }))
  },

  // Eliminar un cliente
  eliminarCliente: async (id) => {
    const { error } = await supabase.from('clientes').delete().eq('id', id)
    if (error) {
      console.error('Error al eliminar cliente:', error)
      return
    }
    set((state) => ({
      clientes: state.clientes.filter((c) => c.id !== id),
    }))
  },
}))

export default useClienteStore