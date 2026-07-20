import { create } from 'zustand'
import productosIniciales from '../data/productosIniciales'

const useProductoStore = create((set) => ({
  // Estado
  productos: productosIniciales,

  // Agregar producto nuevo
  agregarProducto: (producto) => set((state) => ({
    productos: [
      ...state.productos,
      { ...producto, id: Date.now() }
    ]
  })),

  // Editar producto existente
  editarProducto: (id, datos) => set((state) => ({
    productos: state.productos.map((p) =>
      p.id === id ? { ...p, ...datos } : p
    )
  })),

  // Eliminar producto
  eliminarProducto: (id) => set((state) => ({
    productos: state.productos.filter((p) => p.id !== id)
  })),

  // Actualizar stock
  actualizarStock: (id, cantidad) => set((state) => ({
    productos: state.productos.map((p) =>
      p.id === id ? { ...p, stock: p.stock + cantidad } : p
    )
  }))
}))

export default useProductoStore