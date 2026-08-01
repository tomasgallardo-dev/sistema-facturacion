import BuscadorProducto from '../../public/components/venta/BuscadorProducto'
import FormCliente from '../../public/components/venta/FormCliente'
import PanelFactura from '../../public/components/factura/PanelFactura'
import './VentaPage.css'

const VentaPage = () => {

  return (
    <div className="venta-page">
      <div className="venta-page-izquierda">
        <FormCliente />
        <BuscadorProducto />
      </div>
      <div className="venta-page-derecha">
        <PanelFactura />
      </div>
    </div>
  )
}

export default VentaPage