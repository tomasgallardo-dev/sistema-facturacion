// productoService.js
// Capa de datos de productos; única que habla con la tabla 'productos' en Supabase.
// Se conecta con: lib/supabase.js (cliente) y store/useProductoStore.js (su único consumidor).

import supabase from '../lib/supabase'

const TABLA = 'productos'

export const fetchProductos = async () => {
  const { data, error } = await supabase.from(TABLA).select('*').order('nombre')
  if (error) throw new Error(`Error al obtener productos: ${error.message}`)
  return data
}

export const crearProducto = async (producto) => {
  const { data, error } = await supabase.from(TABLA).insert([producto]).select()
  if (error) throw new Error(`Error al crear producto: ${error.message}`)
  return data[0]
}

export const actualizarProducto = async (id, datos) => {
  const { data, error } = await supabase.from(TABLA).update(datos).eq('id', id).select()
  if (error) throw new Error(`Error al editar producto: ${error.message}`)
  return data[0]
}

export const eliminarProducto = async (id) => {
  const { error } = await supabase.from(TABLA).delete().eq('id', id)
  if (error) throw new Error(`Error al eliminar producto: ${error.message}`)
}

// El descuento de stock NO vive acá: lo hace registrar_venta() en Supabase,
// dentro de la misma transacción que guarda la venta.