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

// Descuenta stock de forma SEGURA:
//   1. Lee el stock actual desde la base (no confía en el estado del carrito).
//   2. Verifica que alcance para la cantidad vendida.
//   3. Recién entonces descuenta y devuelve el producto actualizado.
export const descontarStock = async (id, cantidad) => {
  if (cantidad <= 0) throw new Error('Cantidad inválida')

  const { data: producto, error } = await supabase
    .from(TABLA)
    .select('stock')
    .eq('id', id)
    .single()
  if (error) throw new Error(`Error al leer stock: ${error.message}`)

  const nuevoStock = producto.stock - cantidad
  if (nuevoStock < 0) throw new Error('Stock insuficiente')

  const { data, error: updateError } = await supabase
    .from(TABLA)
    .update({ stock: nuevoStock })
    .eq('id', id)
    .select()
  if (updateError) throw new Error(`Error al actualizar stock: ${updateError.message}`)

  return data[0]
}