// useVentasStore.js
// Guarda el historial de todas las ventas finalizadas
// Una venta se agrega cuando el usuario clickea "Finalizar y generar factura"
// A diferencia de useVentaStore (sin s) que maneja la venta en curso,
// este store acumula todas las ventas del día para los reportes
import { create } from "zustand"

const useVentasStore = create((set) => ({
    ventas: [],

    agregarVenta: (venta) => set((state) => ({
        ventas: [...state.ventas, venta]
    })),
    limpiarVentas: () => set ({ ventas: [] })
}))

export default useVentasStore;