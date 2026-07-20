import useProductoStore from "../../store/useProductoStore";
import './ListaProductos.css'


const ListaProductos = () => {
    const { productos } = useProductoStore()
    return (
        <div className="tablaproductos">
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
                            <td>${producto.precio.toLocaleString('es-AR')}</td>
                            <td>{producto.stock}</td>
                            <td>
                                {producto.stock === 0 && '🔴🔴 Sin stock'}
                                {producto.stock > 0 && producto.stock <= 3 && `⚠️ ${producto.stock}`}
                                {producto.stock > 3 && producto.stock}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default ListaProductos;