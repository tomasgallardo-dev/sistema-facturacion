// empresaService.js
// Capa de datos de la empresa del usuario; única que habla con las tablas empresas/perfiles vía RPC.
// Se conecta con: lib/supabase.js (cliente) y store/useEmpresaStore.js (único consumidor).

import supabase from '../lib/supabase'

// Convierte una fila (snake_case) de la DB en el objeto que usa la app.
const aEmpresa = (fila) => ({
  id: fila.id,
  nombre: fila.nombre,
  cuit: fila.cuit,
  direccion: fila.direccion,
  puntoVenta: fila.punto_venta,
  iva: Number(fila.iva),
  descuento: Number(fila.descuento),
  stockBajo: fila.stock_bajo,
})

// Obtiene (o crea) la empresa del usuario logueado.
export const obtenerOCrearEmpresa = async () => {
  const { data, error } = await supabase.rpc('garantizar_empresa')
  if (error) throw new Error(`Error al preparar el negocio: ${error.message}`)
  if (!data) throw new Error('No se pudo obtener el negocio')
  return aEmpresa(data)
}

// Actualiza los datos del negocio (nombre, cuit, dirección, etc.).
export const actualizarEmpresa = async (id, datos) => {
  const { data, error } = await supabase
    .from('empresas')
    .update(datos)
    .eq('id', id)
    .select()
  if (error) throw new Error(`Error al guardar el negocio: ${error.message}`)
  return aEmpresa(data[0])
}

export const fetchEmpresa = async (id) => {
  const { data, error } = await supabase
    .from('empresas')
    .select('*')
    .eq('id', id)
    .single()
  if (error) throw new Error(`Error al obtener el negocio: ${error.message}`)
  return aEmpresa(data)
}