// InventarioPage.jsx
// Página de inventario: alertas de stock bajo, CRUD de productos y listado de proveedores.
// Se conecta con: components/inventario/AlertaStockBajo.jsx, ListaProductos.jsx y ListaProveedores.jsx.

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