// useVentaStore.js
// Store Zustand de la VENTA EN CURSO (carrito): items, cliente y medio de pago.
// Se conecta con: lib/config.js (medio de pago inicial) y useVentasStore.js (historial de ventas finalizadas).

import { create } from 'zustand'
import CONFIG from '../lib/config'

const useVentaStore = create((set) => ({
  // Estado
  items: [],
  cliente: null,
  // Medio de pago seleccionado para la venta actual
  medioPago: CONFIG.mediosPago[0].id,

  // Agregar producto al carrito. Si ya existe, suma la cantidad.
  agregarItem: (producto) =>
    set((state) => {
      const existe = state.items.find((item) => item.id === producto.id)

      if (existe) {
        return {
          items: state.items.map((item) =>
            item.id === producto.id
              ? { ...item, cantidad: item.cantidad + 1 }
              : item
          ),
        }
      }

      return {
        items: [...state.items, { ...producto, cantidad: 1 }],
      }
    }),

  // Restar cantidad. Si llega a 1 y se resta, lo elimina.
  restarItem: (id) =>
    set((state) => {
      const item = state.items.find((item) => item.id === id)

      if (item.cantidad === 1) {
        return { items: state.items.filter((i) => i.id !== id) }
      }

      return {
        items: state.items.map((i) =>
          i.id === id ? { ...i, cantidad: i.cantidad - 1 } : i
        ),
      }
    }),

  // Eliminar producto entero del carrito
  eliminarItem: (id) =>
    set((state) => ({
      items: state.items.filter((item) => item.id !== id),
    })),

  // Guardar cliente seleccionado para esta venta
  setCliente: (cliente) => set({ cliente }),

  // Guardar el medio de pago seleccionado
  setMedioPago: (medioPago) => set({ medioPago }),

  // Limpiar todo al terminar la venta
  limpiarVenta: () => set({ items: [], cliente: null, medioPago: CONFIG.mediosPago[0].id }),
}))

export default useVentaStore