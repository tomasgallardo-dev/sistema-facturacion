import useCarritoStore from '../../../src/store/useCarritoStore'
import './ProductoCard.css'

const ProductoCard = ({ producto }) => {
    const { agregarItem } = useCarritoStore()

    //Definimos si el stock es bajo o agregado 
    const sinStock = producto.stock === 0
    const stockBajo = producto.stock > 0 && producto.stock <= 3

    return (
        <div className={`producto-card ${sinStock ? 'son-stock' : ''}`}>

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
                        ⚠ Stock: {producto.stock}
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