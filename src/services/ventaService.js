// ventaService.js
// Capa de datos de VENTAS. ÚNICA capa que habla con las tablas
// ventas / venta_items y con la función registrar_venta().
// Se conecta con: lib/supabase.js (Supabase) y store/useVentasStore.js (consumidor).

import supabase from '../lib/supabase'

// Convierte una fecha ISO de la DB al formato corto de Argentina (dd/mm/yyyy).
const aFechaLegible = (iso) => {
  if (!iso) return ''
  const fecha = new Date(iso)
  if (Number.isNaN(fecha.getTime())) return iso
  return fecha.toLocaleDateString('es-AR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  })
}

// Convierte una venta de la DB (snake_case) al mismo "shape" que usa la app
// (igual que el objeto factura: cliente, totales, items, medioPago).
const aVenta = (fila) => ({
  id: fila.id,
  numero: fila.numero,
  fecha: aFechaLegible(fila.fecha),
  medioPago: fila.medio_pago,
  cliente: {
    nombre: fila.cliente_nombre || 'Consumidor Final',
    cuit: fila.cliente_cuit || '-',
    condicionIva: fila.cliente_condicion_iva || 'Consumidor Final',
    tipoComprobante: fila.cliente_tipo_comprobante || 'Factura B',
  },
  totales: {
    subtotal: Number(fila.subtotal),
    descuento: Number(fila.descuento),
    iva: Number(fila.iva),
    total: Number(fila.total),
  },
  items: [],
})

// Guarda una venta de forma ATÓMICA en Supabase:
// toma el número secuencial real, guarda cabecera + items y descuenta
// el stock verificando disponibilidad (todo en una transacción).
export const guardarVenta = async ({ items, cliente, totales, medioPago }) => {
  const p_venta = {
    cliente_nombre: cliente?.nombre ?? null,
    cliente_cuit: cliente?.cuit ?? null,
    cliente_condicion_iva: cliente?.condicionIva ?? null,
    cliente_tipo_comprobante: cliente?.tipoComprobante ?? null,
    subtotal: totales.subtotal,
    descuento: totales.descuento,
    iva: totales.iva,
    total: totales.total,
    medio_pago: medioPago,
    items: items.map((item) => ({
      producto_id: item.id,
      nombre: item.nombre,
      precio: item.precio,
      cantidad: item.cantidad,
    })),
  }

  const { data, error } = await supabase.rpc('registrar_venta', { p_venta })
  if (error) throw new Error(error.message)
  if (!data) throw new Error('No se pudo registrar la venta')
  return data
}

// Trae el historial de ventas de la empresa con sus items.
export const fetchVentas = async () => {
  const { data, error } = await supabase
    .from('ventas')
    .select('*')
    .order('created_at', { ascending: false })
  if (error) throw new Error(`Error al traer las ventas: ${error.message}`)

  const ventas = (data || []).map(aVenta)
  if (ventas.length === 0) return ventas

  // Traemos todo el detalle en UNA consulta y lo agrupamos por venta.
  const ids = ventas.map((v) => v.id)
  const { data: items, error: errorItems } = await supabase
    .from('venta_items')
    .select('*')
    .in('venta_id', ids)
    .order('id', { ascending: true })
  if (errorItems) throw new Error(`Error al traer el detalle: ${errorItems.message}`)

  const itemsPorVenta = {}
  ;(items || []).forEach((item) => {
    if (!itemsPorVenta[item.venta_id]) itemsPorVenta[item.venta_id] = []
    itemsPorVenta[item.venta_id].push({
      id: item.producto_id || item.id,
      nombre: item.nombre,
      precio: Number(item.precio),
      cantidad: item.cantidad,
    })
  })

  ventas.forEach((venta) => {
    venta.items = itemsPorVenta[venta.id] || []
  })

  return ventas
}