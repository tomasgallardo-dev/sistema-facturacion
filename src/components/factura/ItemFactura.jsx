import useCarritoStore from '../../../src/store/useCarritoStore'
import './ItemFactura.css'

const ItemFactura = ({item}) => {
    const { agregarItem, restarItem, eliminarItem } = useCarritoStore()

    return (
        <div className="item-factura">
            <div className="item-factura-info">
                <span className="item-factura-nombre">{item.nombre}</span>
                <span className="item-facura-precio-unit">
                    ${item.precio.toLocaleString('es-AR')} c/u
                </span>
            </div>

        <div className="item-factura-controles">
            <button onClick={() => restarItem(item.id)}>-</button>
            <span>{item.cantidad}</span>
            <button onClick={() => agregarItem(item)}>+</button>
        </div>

        <span className="item-factura-subtotal">
            ${(item.precio * item.cantidad).toLocaleString('es-AR')}
        </span>

        <button
            className="item-factura-eliminar"
            onClick={() => eliminarItem(item.id)}
        >
            🗑
        </button>
    </div>
    )
}

export default ItemFactura