// useFactura.js
// Hook para manejar la lógica de generación de facturas.
// Se encarga de:
//   - Generar el número de factura secuencial.
//   - Obtener la fecha actual formateada (solo una vez por montaje).
//   - Armar el objeto completo de datos de la factura a partir de la venta.
//   - Llevar el conteo de facturas generadas en la sesión.

import { useMemo, useState, useCallback } from 'react'
import generarNumeroFactura from '../utils/generarNumeroFactura'

const useFactura = () => {
  // Contador de facturas generadas en la sesión
  const [facturasGeneradas, setFacturasGeneradas] = useState(0)

  // La fecha se calcula UNA sola vez al montar el hook
  // (no queremos que cambie si la venta se extiende pasada la medianoche)
  const fechaActual = useMemo(() => {
    return new Date().toLocaleDateString('es-AR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    })
  }, [])

  /**
   * Construye el objeto completo de una factura.
   * @param {Object} params - { items, cliente, totales, medioPago }
   * @returns {Object} - Factura con número, fecha, datos del cliente, etc.
   */
  const crearFactura = useCallback(({ items, cliente, totales, medioPago }) => {
    // Generamos el número secuencial de factura
    const numero = generarNumeroFactura()
    setFacturasGeneradas((n) => n + 1)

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
      // Datos del comercio emisor
      empresa: {
        nombre: 'Supermercado JS',
        cuit: '30-12345678-9',
        direccion: 'Corrientes, Argentina',
      },
    }
  }, [fechaActual])

  return {
    fechaActual,
    facturasGeneradas,
    crearFactura,
  }
}

export default useFactura

