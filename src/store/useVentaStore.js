import { create } from "zustand";
import productosIniciales from "../data/productosIniciales";
import clientesIniciales from "../data/clientesIniciales";

const useVentaStore = create((set) => ({
  //Estado
  productos: productosIniciales,
  clientes: clientesIniciales,
  items: [],
  cliente: null,

  //Agregar producto al carrito
  //Si el producto ya existe, suma la cantidad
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

  //Eliminar producto por id
  eliminarItem: (id) =>
    set((state) => ({
      items: state.items.filter((item) => item.id !== id),
    })),

  //Guardar clientes seleccionado
  setCliente: (cliente) => set({ cliente }),

  //limpiar todo al terminar la venta
  limpiarVenta: () => set({ items: [], cliente: null }),
}));

export default useVentaStore;
