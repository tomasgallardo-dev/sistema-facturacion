// ListaProductos.jsx
// Tabla de productos con alta, edición y eliminación a través de FormProducto.
// Se conecta con: store/useProductoStore.js (productos y acciones) y components/inventario/FormProducto.jsx.

import useProductoStore from "../../store/useProductoStore";
import useEmpresaStore from "../../store/useEmpresaStore";
import CONFIG from "../../lib/config";
import "./ListaProductos.css";
import { useState, useEffect } from "react";
import FormProducto from "./FormProducto";

const ListaProductos = () => {
const { productos, eliminarProducto, fetchProductos } = useProductoStore();
const umbralStockBajo = useEmpresaStore((s) => s.empresa?.stockBajo ?? CONFIG.stockBajo);

useEffect (() => {
    fetchProductos();
}, [fetchProductos]);

const [mostrarForm, setMostrarForm] = useState(false);
const [productoEditar, setProductoEditar] = useState(null);

    return (
        <div className="tablaproductos">
            <button
                onClick={() => {
                setProductoEditar(null);
                setMostrarForm(true);
                }}
            >
                + Nuevo producto
            </button>

        <table>
            <thead>
                <tr>
                    <th>Nombre</th>
                    <th>Categoria</th>
                    <th>Precio</th>
                    <th>Stock</th>
                    <th>Acciones</th>
                </tr>
            </thead>
            <tbody>
                {productos.map((producto) => (
                    <tr key={producto.id}>
                        <td>{producto.nombre}</td>
                        <td>{producto.categoria}</td>
                        <td>${producto.precio.toLocaleString("es-AR")}</td>
                        <td>
                        {producto.stock === 0 && (
                            <span className="sin-stock">Sin stock</span>
                        )}
                        {producto.stock > 0 && producto.stock <= umbralStockBajo && (
                            <span className="stock-bajo">{producto.stock} bajo</span>
                        )}
                        {producto.stock > umbralStockBajo && producto.stock}
                        </td>
                        <td>
                            <button
                                className="btn-editar"
                                onClick={() => {
                                setProductoEditar(producto);
                                setMostrarForm(true);
                                }}
                            >
                            Editar
                            </button>
                            <button
                                className="btn-eliminar"
                                onClick={() => eliminarProducto(producto.id)}
                            >
                            Eliminar
                            </button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>

                {mostrarForm && (
                    <FormProducto
                        producto={productoEditar}
                        onCerrar={() => setMostrarForm(false)}
                    />
                )}
        </div>
    );
};

export default ListaProductos;
