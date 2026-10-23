// BuscadorProducto.jsx
// Busca productos por nombre o código, filtra por categoría y los muestra en tarjetas.
// Se conecta con: store/useProductoStore.js (catálogo) y components/venta/ProductoCard.jsx.

import { useState, useEffect } from 'react';
import useProductoStore from '../../store/useProductoStore'
import Icon from '../ui/Icon'
import ProductoCard from './ProductoCard'
import './BuscadorProducto.css'

const BuscadorProducto = () => {
    const { productos, fetchProductos } = useProductoStore()

    useEffect(() => {
        fetchProductos()
    }, [fetchProductos])

    const [busqueda, setBusqueda] = useState('')
    const [categoriaActiva, setCategoriaActiva] = useState('Todos')

    //Sacamos las categorias unicas de los productos
    const categorias = ['Todos', ...new Set(productos.map(p => p.categoria))]

    //Filtramos los productos segun busqueda y categoria
    const productosFiltrados = productos.filter(producto => {
        const coincideNombre = producto.nombre
        .toLowerCase()
        .includes(busqueda.toLowerCase())

        const coincideCategoria = 
        categoriaActiva === 'Todos' ||
        producto.categoria === categoriaActiva

        return coincideNombre && coincideCategoria
    })

    return (
        <div className="buscador">

            <div className="buscador-search">
                <Icon className="buscador-icon" name="buscar" size={15} />
                <input
                    type="text"
                    placeholder="Buscar por nombre o código..."
                    value={busqueda}
                    onChange={(e) => setBusqueda(e.target.value)}
                    className="buscador-input"
                />
                {busqueda && (
                    <button className="buscador-clear"
                    onClick={() => setBusqueda('')}
                    >
                        ✕
                    </button>
                )}
            </div>

            <div className="buscador-categorias">
                {categorias.map(categoria => (
                    <button
                    key={categoria}
                    className={`categoria-btn ${categoriaActiva === categoria ? 'activa' : ''}`}
                    onClick={() => setCategoriaActiva(categoria)}
                    >
                        {categoria}
                    </button>
                ))}
            </div>

            {productosFiltrados.length === 0 ? (
                <div className="buscador-vacio">
                    No se encontraron productos para "{busqueda}"
                </div>
            ) : (
                <div className="productos-grid">
                    {productosFiltrados.map(producto => (
                        <ProductoCard
                        key={producto.id}
                        producto={producto}
                        />
                    ))}
                </div>
            )}
        </div>
    )
}

export default BuscadorProducto