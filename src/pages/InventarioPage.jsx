// InventarioPage.jsx
// Página de inventario.
// Muestra las alertas de stock bajo, la lista de productos (CRUD completo)
// y la lista de proveedores.

import ListaProductos from '../components/inventario/ListaProductos'
import AlertaStockBajo from '../components/inventario/AlertaStockBajo'
import ListaProveedores from '../components/inventario/ListaProveedores'

const InventarioPage = () => {
  return (
    <div className="inventario">
      <AlertaStockBajo />
      <ListaProductos />
      <ListaProveedores />
    </div>
  )
}

export default InventarioPage

