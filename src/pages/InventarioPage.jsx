// InventarioPage.jsx
// Página de inventario.
// Muestra las alertas de stock bajo, la lista de productos (CRUD completo)
// y la lista de proveedores.

import ListaProductos from '../../public/components/inventario/ListaProductos'
import AlertaStockBajo from '../../public/components/inventario/AlertaStockBajo'
import ListaProveedores from '../../public/components/inventario/ListaProveedores'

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

