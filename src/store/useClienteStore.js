// useClienteStore.js
// Store de clientes con Zustand.
// Maneja el CRUD completo de clientes del sistema.
// Los clientes iniciales se cargan desde data/clientesIniciales.js.
//
// Diferencia con useVentaStore:
//   - useVentaStore  → cliente seleccionado para la venta ACTUAL.
//   - useClienteStore → el catálogo/maestro de clientes (alta, baja, modificación).

import { create } from 'zustand'
import clientesIniciales from '../data/clientesIniciales'

const useClienteStore = create((set) => ({
  // Estado inicial: clientes precargados de ejemplo
  clientes: clientesIniciales,

  // Agregar un cliente nuevo al catálogo
  agregarCliente: (cliente) =>
    set((state) => ({
      clientes: [
        ...state.clientes,
        // Asignamos un id único basado en la marca de tiempo
        { ...cliente, id: Date.now() },
      ],
    })),

  // Editar un cliente existente, buscándolo por su id
  editarCliente: (id, datos) =>
    set((state) => ({
      clientes: state.clientes.map((c) =>
        c.id === id ? { ...c, ...datos } : c
      ),
    })),

  // Eliminar un cliente por su id
  eliminarCliente: (id) =>
    set((state) => ({
      clientes: state.clientes.filter((c) => c.id !== id),
    })),
}))

export default useClienteStore

