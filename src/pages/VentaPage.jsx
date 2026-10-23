// VentaPage.jsx
// Página principal de venta: formulario de cliente, buscador de productos y panel de factura.
// Se conecta con: components/venta/FormCliente.jsx, BuscadorProducto.jsx y PanelFactura.jsx.

import BuscadorProducto from '../components/venta/BuscadorProducto'
import FormCliente from '../components/venta/FormCliente'
import PanelFactura from '../components/venta/PanelFactura'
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