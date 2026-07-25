import ListaProductos from '../components/inventario/ListaProductos'
import AlertaStockBajo from '../components/inventario/AlertaStockBajo';
const InventarioPage = () => {
  return (
    <div className="inventario">
      <AlertaStockBajo />
      <ListaProductos />
    </div>
  )
}

export default InventarioPage;