// useProductoStore.js
// Store Zustand de productos: estado en memoria y acciones de CRUD/stock delegadas a los servicios.
// Se conecta con: services/productoService.js (Supabase) y store/useEmpresaStore.js (empresa_id).

import { create } from 'zustand'
import useEmpresaStore from './useEmpresaStore'
import {
  fetchProductos,
  crearProducto,
  actualizarProducto,
  eliminarProducto,
  descontarStock,
} from '../services/productoService'

const useProductoStore = create((set) => ({
  // Estado
  productos: [],
  cargando: false,
  error: null,

  // Fetch
  fetchProductos: async () => {
    set({ cargando: true, error: null })
    try {
      const data = await fetchProductos()
      set({ productos: data })
    } catch (error) {
      set({ error: error.message })
    } finally {
      set({ cargando: false })
    }
  },

  // Agregar producto nuevo
  agregarProducto: async (producto) => {
    try {
      const empresa_id = useEmpresaStore.getState().empresa?.id
      const nuevo = await crearProducto({ ...producto, empresa_id })
      set((state) => ({ productos: [...state.productos, nuevo] }))
      return nuevo
    } catch (error) {
      set({ error: error.message })
      return null
    }
  },

  // Editar producto existente
  editarProducto: async (id, datos) => {
    try {
      const actualizado = await actualizarProducto(id, datos)
      set((state) => ({
        productos: state.productos.map((p) =>
          p.id === id ? { ...p, ...actualizado } : p
        ),
      }))
      return actualizado
    } catch (error) {
      set({ error: error.message })
      return null
    }
  },

  // Eliminar producto
  eliminarProducto: async (id) => {
    try {
      await eliminarProducto(id)
      set((state) => ({
        productos: state.productos.filter((p) => p.id !== id),
      }))
    } catch (error) {
      set({ error: error.message })
      return null
    }
  },

  // Descontar stock tras una venta (verifica disponibilidad en la DB)
  descontarStock: async (id, cantidad) => {
    try {
      const actualizado = await descontarStock(id, cantidad)
      set((state) => ({
        productos: state.productos.map((p) =>
          p.id === id ? { ...p, stock: actualizado.stock } : p
        ),
      }))
      return actualizado
    } catch (error) {
      set({ error: error.message })
      throw error
    }
  },
}))

export default useProductoStore