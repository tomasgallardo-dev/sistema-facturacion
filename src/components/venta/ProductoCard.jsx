// ProductoCard.jsx
// Tarjeta de producto: muestra stock/precio y agrega el producto al carrito.
// Se conecta con: store/useVentaStore.js (agregarItem), store/useEmpresaStore.js y lib/config.js (umbral de stock bajo).

import useVentaStore from '../../store/useVentaStore'
import useEmpresaStore from '../../store/useEmpresaStore'
import CONFIG from '../../lib/config'
import './ProductoCard.css'

const ProductoCard = ({ producto }) => {
    const { agregarItem } = useVentaStore()
    const umbralStockBajo = useEmpresaStore((s) => s.empresa?.stockBajo ?? CONFIG.stockBajo)

    //Definimos si el stock es bajo o agregado
    const sinStock = producto.stock === 0
    const stockBajo = producto.stock > 0 && producto.stock <= umbralStockBajo

    return (
        <div className={`producto-card ${sinStock ? 'sin-stock' : ''}`}>

            <div className="producto-card-info"><span className="producto-card-categoria">
                {producto.categoria}
                </span>
                <h3 className="producto-card-nombre">
                    {producto.nombre}
                </h3>
                <span className="producto-card-precio">
                    ${producto.precio.toLocaleString('es-AR')}
                </span>
            </div>

            <div className="producto-card-footer">
                {/* Alerta de stock */}
                {sinStock && (
                    <span className="producto-card-stock sin-stock-text">
                        Sin stock
                    </span>
                )}
                {stockBajo && (
                    <span className="producto-card-stock stock-bajo-text">
                        Stock bajo: {producto.stock}
                    </span>
                )}
                {!sinStock && !stockBajo && (
                    <span className="producto-card-stock">
                        Stock: {producto.stock}
                    </span>
                )}

                <button className="producto-card-btn"
                onClick={() => agregarItem(producto)}
                disabled={sinStock}
                >
                    + agregar
                </button>

            </div>
        </div>
    )
}

export default ProductoCard