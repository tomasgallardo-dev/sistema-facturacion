// useVentasStore.js
// ÚNICA fuente de verdad del historial de ventas finalizadas.
// Desde F3 las ventas VIVEN en Supabase (ventaService), pero el store
// mantiene la copia en memoria para que los reportes (dashboard,
// gráfico, cierre de caja, exportación) funcionen igual que antes.
// Se conecta con: services/ventaService.js (guardarVenta, fetchVentas).

import { create } from 'zustand'
import { guardarVenta, fetchVentas } from '../services/ventaService'

const useVentasStore = create((set, get) => ({
  // Historial de ventas finalizadas
  ventas: [],
  cargando: false,
  error: null,

  // Llena el historial desde Supabase (se llama al entrar a reportes).
  fetchVentasDB: async () => {
    set({ cargando: true, error: null })
    try {
      const ventas = await fetchVentas()
      set({ ventas })
    } catch (error) {
      set({ error: error.message })
    } finally {
      set({ cargando: false })
    }
  },

  // Guarda la venta en Supabase de forma atómica (número secuencial +
  // stock verificado en la DB). Devuelve la fila guardada.
  registrarVenta: async (datos) => {
    try {
      return await guardarVenta(datos)
    } catch (error) {
      set({ error: error.message })
      throw error
    }
  },

  // Agregar una venta al historial en memoria (se usa tras registrar).
  agregarVenta: (venta) =>
    set((state) => ({
      ventas: [...state.ventas, venta],
    })),

  // Ventas registradas hoy (fecha local de Argentina).
  ventasDelDia: () => {
    const hoy = new Date().toLocaleDateString('es-AR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    })
    return get().ventas.filter((v) => v.fecha === hoy)
  },

  // ---- SELECTORES (métricas derivadas) ----

  // Total de ingresos de una lista de ventas (por defecto, todo el historial)
  totalIngresos: (ventas = get().ventas) =>
    ventas.reduce((acc, v) => acc + (v.totales?.total || 0), 0),

  // Cantidad total de ventas realizadas
  totalVentas: (ventas = get().ventas) => ventas.length,

  // Total de items vendidos (suma de cantidades)
  totalItemsVendidos: (ventas = get().ventas) =>
    ventas.reduce(
      (acc, v) =>
        acc +
        (v.items || []).reduce((sum, item) => sum + (item.cantidad || 0), 0),
      0
    ),

  // Promedio de venta por ticket
  ticketPromedio: (ventas = get().ventas) => {
    const cantidad = ventas.length
    if (cantidad === 0) return 0
    return get().totalIngresos(ventas) / cantidad
  },

  // Ventas agrupadas por fecha: [{ fecha, total, cantidad }]
  ventasPorDia: (ventas = get().ventas) => {
    const mapa = {}
    ventas.forEach((v) => {
      const fecha = v.fecha || 'Sin fecha'
      if (!mapa[fecha]) {
        mapa[fecha] = { fecha, total: 0, cantidad: 0 }
      }
      mapa[fecha].total += v.totales?.total || 0
      mapa[fecha].cantidad += 1
    })
    return Object.values(mapa)
  },

  // Ventas agrupadas por medio de pago: [{ medioPago, total, cantidad }]
  ventasPorMedioPago: (ventas = get().ventas) => {
    const mapa = {}
    ventas.forEach((v) => {
      const medio = v.medioPago || 'efectivo'
      if (!mapa[medio]) {
        mapa[medio] = { medioPago: medio, total: 0, cantidad: 0 }
      }
      mapa[medio].total += v.totales?.total || 0
      mapa[medio].cantidad += 1
    })
    return Object.values(mapa)
  },
}))

export default useVentasStore