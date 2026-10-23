// useFactura.js
// Hook que arma el objeto completo de la factura: número, fecha, cliente, items, totales y empresa.
// Se conecta con: utils/generarNumeroFactura.js, lib/config.js, store/useEmpresaStore.js y components/venta/PanelFactura.jsx.

import { useCallback, useMemo } from 'react'
import generarNumeroFactura from '../utils/generarNumeroFactura'
import CONFIG from '../lib/config'
import useEmpresaStore from '../store/useEmpresaStore'

const useFactura = () => {
  // Empresa del usuario logueado: sus datos van impresos en el PDF.
  const empresa = useEmpresaStore((s) => s.empresa)

  const fechaActual = useMemo(() => new Date().toLocaleDateString('es-AR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }), [])

  /**
   * Construye el objeto completo de una factura.
   * @param {Object} params - { items, cliente, totales, medioPago }
   * @returns {Object} - Factura con número, fecha, datos del cliente, etc.
   */
  const crearFactura = useCallback(({ items, cliente, totales, medioPago, numero: numeroExterno }) => {
    // Si la DB ya generó el número (registrar_venta), se usa ESE número real.
    const numero = numeroExterno || generarNumeroFactura(empresa?.puntoVenta ?? CONFIG.puntoVenta)

    return {
      numero,
      fecha: fechaActual,
      items,
      // Si no hay cliente seleccionado, usamos "Consumidor Final"
      cliente: cliente || {
        nombre: 'Consumidor Final',
        cuit: '-',
        condicionIva: 'Consumidor Final',
        tipoComprobante: 'Factura B',
      },
      totales,
      medioPago,
      // Datos del comercio emisor (configurable)
      empresa: {
        nombre: empresa?.nombre ?? CONFIG.empresa.nombre,
        cuit: empresa?.cuit ?? CONFIG.empresa.cuit,
        direccion: empresa?.direccion ?? CONFIG.empresa.direccion,
      },
    }
  }, [empresa, fechaActual])

  return {
    fechaActual,
    crearFactura,
  }
}

export default useFactura