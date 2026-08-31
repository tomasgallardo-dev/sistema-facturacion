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
  agregarCliente: (cliente) =>
    set((state) => ({
      clientes: [...state.clientes, cliente],
    })),

  // Editar un cliente existente
  editarCliente: (id, datos) =>
    set((state) => ({
      clientes: state.clientes.map((c) =>
        c.id === id ? { ...c, ...datos } : c
      ),
    })),

  // Eliminar un cliente
  eliminarCliente: (id) =>
    set((state) => ({
      clientes: state.clientes.filter((c) => c.id !== id),
    })),
}))

export default useClienteStore