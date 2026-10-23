// AlertaStockBajo.jsx
// Muestra una alerta con los productos cuyo stock está en o por debajo del umbral configurado.
// Se conecta con: store/useProductoStore.js, store/useEmpresaStore.js y lib/config.js (umbral).

import useProductoStore from '../../store/useProductoStore'
import useEmpresaStore from '../../store/useEmpresaStore'
import CONFIG from '../../lib/config'
import './AlertaStockBajo.css'

const AlertaStockBajo = () => {
    const { productos } = useProductoStore()
    const umbralStockBajo = useEmpresaStore((s) => s.empresa?.stockBajo ?? CONFIG.stockBajo)

    const productosConProblema = productos.filter(p => p.stock <= umbralStockBajo)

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