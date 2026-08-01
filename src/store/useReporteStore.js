// useReporteStore.js
// Store de reportes con Zustand.
// Mantiene las ventas del día (historial) que alimentan los reportes:
//   - Dashboard con totales y contadores.
//   - Gráfico de ventas por día.
//   - Cierre de caja.
//   - Exportación a Excel/CSV.
//
// NOTA: Este store es la fuente de verdad de las ventas finalizadas.
// useVentasStore.js también guarda ventas; aquí centralizamos la lógica
// de reportes sobre la misma lista.

import { create } from 'zustand'

const useReporteStore = create((set, get) => ({
  // Historial de ventas finalizadas
  ventas: [],

  // Agregar una venta al historial
  agregarVenta: (venta) =>
    set((state) => ({
      ventas: [...state.ventas, venta],
    })),

  // Eliminar todas las ventas (útil para reiniciar el día)
  limpiarVentas: () => set({ ventas: [] }),

  // ---- SELECTORES (computan valores derivados) ----

  // Total de ingresos de todas las ventas
  totalIngresos: () =>
    get().ventas.reduce((acc, v) => acc + (v.totales?.total || 0), 0),

  // Cantidad total de ventas realizadas
  totalVentas: () => get().ventas.length,

  // Total de items vendidos (suma de cantidades)
  totalItemsVendidos: () =>
    get().ventas.reduce(
      (acc, v) =>
        acc +
        (v.items || []).reduce((sum, item) => sum + (item.cantidad || 0), 0),
      0,
    ),

  // Promedio de venta por ticket
  ticketPromedio: () => {
    const ventas = get().ventas
    if (ventas.length === 0) return 0
    return get().totalIngresos() / ventas.length
  },

  // Ventas agrupadas por fecha: [{ fecha, total, cantidad }]
  ventasPorDia: () => {
    const mapa = {}
    get().ventas.forEach((v) => {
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
  ventasPorMedioPago: () => {
    const mapa = {}
    get().ventas.forEach((v) => {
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

export default useReporteStore

