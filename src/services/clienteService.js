// clienteService.js
// Capa de datos de clientes; única que habla con la tabla 'clientes' en Supabase.
// Se conecta con: lib/supabase.js (cliente) y store/useClienteStore.js (único consumidor).

import supabase from '../lib/supabase'

const TABLA = 'clientes'

export const fetchClientes = async () => {
  const { data, error } = await supabase.from(TABLA).select('*').order('nombre')
  if (error) throw new Error(`Error al traer clientes: ${error.message}`)
  return data
}

export const crearCliente = async (cliente) => {
  const { data, error } = await supabase.from(TABLA).insert([cliente]).select()
  if (error) throw new Error(`Error al crear cliente: ${error.message}`)
  return data[0]
}

export const actualizarCliente = async (id, datos) => {
  const { data, error } = await supabase.from(TABLA).update(datos).eq('id', id).select()
  if (error) throw new Error(`Error al editar cliente: ${error.message}`)
  return data[0]
}

export const eliminarCliente = async (id) => {
  const { error } = await supabase.from(TABLA).delete().eq('id', id)
  if (error) throw new Error(`Error al eliminar cliente: ${error.message}`)
}