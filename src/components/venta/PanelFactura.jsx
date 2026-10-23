// PanelFactura.jsx
// Panel derecho de la venta: items del carrito, totales, medio de pago y finalización de la venta.
// Se conecta con: store/useVentaStore.js, store/useVentasStore.js, hooks/useFactura.js y hooks/useStock.js.

import { useState } from 'react'
import useVentaStore from '../../store/useVentaStore'
import useVentasStore from '../../store/useVentasStore'
import useProductoStore from '../../store/useProductoStore'
import calcularTotales from '../../utils/calcularTotales'
import useFactura from '../../hooks/useFactura'
import useStock from '../../hooks/useStock'
import useEmpresaStore from '../../store/useEmpresaStore'
import CONFIG from '../../lib/config'
import ItemFactura from './ItemFactura'
import SelectorPago from './SelectorPago'
import ModalFacturaFinal from '../factura/ModalFacturaFinal'
import './PanelFactura.css'

const PanelFactura = () => {
  const { items, cliente, medioPago, setMedioPago, limpiarVenta } = useVentaStore()
  const { registrarVenta, agregarVenta } = useVentasStore()
  const { crearFactura } = useFactura()
  const { verificarStockVenta } = useStock()
  // Config del negocio (IVA/descuento) desde la empresa logueada.
  const empresa = useEmpresaStore((s) => s.empresa)

  const [factura, setFactura] = useState(null)
  const [error, setError] = useState(null)
  const [finalizando, setFinalizando] = useState(false)

  const config = {
    iva: empresa?.iva ?? CONFIG.iva,
    descuento: empresa?.descuento ?? CONFIG.descuento,
  }

  const totales = calcularTotales(items, config)

  const handleFinalizar = async () => {
    if (items.length === 0) return

    if (!verificarStockVenta(items)) {
      setError('No hay stock suficiente para completar la venta.')
      return
    }

    setFinalizando(true)
    setError(null)

    try {
      // La DB registra la venta de forma ATÓMICA: número secuencial real
      // + descuento de stock verificado (todo en una transacción).
      const ventaGuardada = await registrarVenta({ items, cliente, totales, medioPago })

      // La DB es la fuente de verdad: usa sus totales y su detalle real.
      const totalesGuardados = {
        subtotal: Number(ventaGuardada.subtotal ?? totales.subtotal),
        descuento: Number(ventaGuardada.descuento ?? totales.descuento),
        iva: Number(ventaGuardada.iva ?? totales.iva),
        total: Number(ventaGuardada.total ?? totales.total),
      }

      const itemsGuardados =
        Array.isArray(ventaGuardada.items) && ventaGuardada.items.length > 0
          ? ventaGuardada.items.map((item) => ({
              ...item,
              precio: Number(item.precio),
              cantidad: Number(item.cantidad),
            }))
          : items

      // Factura para el PDF: usamos el número real que generó la DB.
      const nuevaFactura = crearFactura({
        items: itemsGuardados,
        cliente,
        totales: totalesGuardados,
        medioPago,
        numero: ventaGuardada.numero,
      })

      agregarVenta(nuevaFactura)
      setFactura(nuevaFactura)

      // Refresca el stock local con los valores reales de la DB.
      useProductoStore.getState().fetchProductos()
    } catch (e) {
      setError(e.message)
    } finally {
      setFinalizando(false)
    }
  }

  const handleCerrarModal = () => {
    setFactura(null)
    limpiarVenta()
  }

  return (
    <div className="panel-factura">
      <div className="panel-factura-header">
        <span>Factura</span>
        <span className="panel-factura-count">
          {items.length} {items.length === 1 ? 'ítem' : 'ítems'}
        </span>
      </div>

      <div className="panel-factura-items">
        {items.length === 0 ? (
          <div className="panel-factura-vacio">No hay productos agregados</div>
        ) : (
          items.map((item) => <ItemFactura key={item.id} item={item} />)
        )}
      </div>

      <div className="panel-factura-totales">
        <div className="total-row">
          <span>Subtotal</span>
          <span>${totales.subtotal.toLocaleString('es-AR')}</span>
        </div>
        <div className="total-row">
          <span>Descuento {Math.round(config.descuento * 100)}%</span>
          <span className="descuento">
            −${totales.descuento.toLocaleString('es-AR')}
          </span>
        </div>
        <div className="total-row">
          <span>IVA {Math.round(config.iva * 100)}%</span>
          <span>${totales.iva.toLocaleString('es-AR')}</span>
        </div>
        <div className="total-row total-final">
          <span>Total</span>
          <span>${totales.total.toLocaleString('es-AR')}</span>
        </div>

        <SelectorPago medioPago={medioPago} onCambio={setMedioPago} />

        {error && <div className="panel-factura-error">{error}</div>}

        <button
          className="btn-finalizar"
          disabled={items.length === 0 || finalizando}
          onClick={handleFinalizar}
        >
          {finalizando ? 'Procesando...' : 'Finalizar y generar factura'}
        </button>
      </div>

      {factura && (
        <ModalFacturaFinal factura={factura} onCerrar={handleCerrarModal} />
      )}
    </div>
  )
}

export default PanelFactura