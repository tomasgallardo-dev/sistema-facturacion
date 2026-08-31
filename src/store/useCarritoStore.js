import { create } from "zustand";

const useCarritoStore = create((set) => ({
  // Estado
  items: [],
  cliente: null,
  // Medio de pago seleccionado para la venta actual
  medioPago: 'efectivo',

  // Agregar producto al carrito
  // Si el producto ya existe, suma la cantidad
  agregarItem: (producto) =>
    set((state) => {
      const existe = state.items.find((item) => item.id === producto.id);

      if (existe) {
        return {
          items: state.items.map((item) =>
            item.id === producto.id
              ? { ...item, cantidad: item.cantidad + 1 }
              : item,
          ),
        };
      }

      return {
        items: [...state.items, { ...producto, cantidad: 1 }],
      };
    }),

  // Restar cantidad de un producto
  restarItem: (id) =>
    set((state) => {
      const item = state.items.find((item) => item.id === id);

      // Si tiene cantidad 1 y le restás → lo elimina directamente
      if (item.cantidad === 1) {
        return {
          items: state.items.filter((i) => i.id !== id),
        };
      }

      // Si tiene más de 1 → solo resta 1
      return {
        items: state.items.map((i) =>
          i.id === id ? { ...i, cantidad: i.cantidad - 1 } : i,
        ),
      };
    }),

  // Eliminar producto entero del carrito por id
  eliminarItem: (id) =>
    set((state) => ({
      items: state.items.filter((item) => item.id !== id),
    })),

  // Guardar cliente seleccionado para esta venta
  setCliente: (cliente) => set({ cliente }),

  // Guardar el medio de pago seleccionado
  setMedioPago: (medioPago) => set({ medioPago }),

  // Limpiar todo al terminar la venta
  limpiarVenta: () => set({ items: [], cliente: null, medioPago: 'efectivo' }),
}));

export default useCarritoStore;