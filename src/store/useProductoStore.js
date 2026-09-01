import { create } from 'zustand'
import supabase from '../lib/supabase'

const useProductoStore = create((set) => ({
  // Estado
  productos: [],

  // Fetch
  fetchProductos: async () => {
    const { data, error } = await supabase.from('productos').select('*');
    if (error) {
      console.error('Error al obtener productos:', error);
      return null;
    }
    set({ productos: data });
  },


  // Agregar producto nuevo
  agregarProducto: async (producto) => {
    const { data, error } = await 
    supabase.from('productos')
    .insert([producto])
    .select();

    if (error) {
      console.error('Error al agregar producto:', error);
      return null;
    }
    set((state) => ({
      productos: [
        ...state.productos,
        { ...data[0] }
      ]
    }));
  },

  // Editar producto existente
  editarProducto: async (id, datos) => {
    const { data, error } = await
    supabase.from('productos')
    .update(datos)
    .eq('id', id)
    .select();

    if (error) {
      console.error('Error al editar producto:', error);
      return null;
    }
    set((state) => ({
      productos: state.productos.map((p) =>
        p.id === id ? { ...p, ...data[0] } : p
      )
    }));
  },

  // Eliminar producto
  eliminarProducto: async (id) => {
    const { error } = await supabase.from('productos').delete().eq('id', id);
    if (error) {
      console.error('Error al eliminar producto:', error);
      return null;
    }
    set((state) => ({
      productos: state.productos.filter((p) => p.id !== id)
    }));
  },

  // Actualizar stock
  actualizarStock: async (id, cantidad) => {
    const { data, error } = await
    supabase.from('productos')
    .update({ stock: cantidad })
    .eq('id', id)
    .select();

    if (error) {
      console.error('Error al actualizar stock:', error);
      return null;
    }
    set((state) => ({
      productos: state.productos.map((p) =>
        p.id === id ? { ...p, stock: data[0].stock } : p
      )
    }));
  }
}))

export default useProductoStore