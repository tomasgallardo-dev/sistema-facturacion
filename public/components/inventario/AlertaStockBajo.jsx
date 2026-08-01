import useProductoStore from '../../../src/store/useProductoStore'
import './AlertaStockBajo.css'

const AlertaStockBajo = () => {
    const { productos } = useProductoStore()

    const productosConProblema = productos.filter(p => p.stock <= 3)

    if (productosConProblema.length === 0) return null

    return (
        <div className="alerta-stock">
            <span>⚠️ Productos con stock bajo</span>
            <ul>
                {productosConProblema.map(p => (
                    <li key={p.id}>
                        {p.nombre} — {p.stock === 0 ? '🔴 Sin stock' : `${p.stock} unidades`}
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default AlertaStockBajo;