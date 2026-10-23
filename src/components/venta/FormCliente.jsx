// FormCliente.jsx
// Selector de cliente para la venta: elige del catálogo existente o crea uno rápido.
// Se conecta con: store/useVentaStore.js, store/useClienteStore.js y components/clientes/ClienteForm.jsx.

import { useState, useEffect } from 'react'
import useVentaStore from '../../store/useVentaStore'
import useClienteStore from '../../store/useClienteStore'
import ClienteForm from '../clientes/ClienteForm'
import Icon from '../ui/Icon'
import './FormCliente.css'

const FormCliente = () => {
  // La venta en curso maneja al cliente seleccionado
  const { cliente, setCliente } = useVentaStore()

  // El catálogo maestro de clientes viene de Supabase vía servicios
  const { clientes, fetchClientes } = useClienteStore()

  useEffect(() => {
    fetchClientes()
  }, [fetchClientes])

  const [modoNuevo, setModoNuevo] = useState(false)

  const handleSeleccionar = (e) => {
    const id = Number(e.target.value)
    const encontrado = clientes.find((c) => c.id === id)
    setCliente(encontrado || null)
  }

  return (
    <div className="form-cliente">
      {!modoNuevo ? (
        <div className="form-cliente-selector">
          <div className="form-cliente-select-wrap">
            <Icon className="form-cliente-icon" name="clientes" size={15} />
            <select
              onChange={handleSeleccionar}
              value={cliente?.id || ''}
              className="form-cliente-select"
            >
              <option value="">Seleccioná un cliente...</option>
              {clientes.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.nombre} - {c.tipoComprobante}
                </option>
              ))}
            </select>
          </div>

          <button
            className="btn-nuevo-cliente"
            onClick={() => setModoNuevo(true)}
          >
            + Nuevo
          </button>
        </div>
      ) : (
        <ClienteForm
          onGuardar={(creado) => {
            if (creado) setCliente(creado)
            setModoNuevo(false)
          }}
          onCerrar={() => setModoNuevo(false)}
        />
      )}

      {cliente && !modoNuevo && (
        <div className="form-cliente-activo">
          <span className="cliente-activo-nombre">{cliente.nombre}</span>
          <span className="cliente-activo-tipo">{cliente.tipoComprobante}</span>
          <span className="cliente-activo-cuit">{cliente.cuit}</span>

          <button
            className="btn-cambiar-cliente"
            onClick={() => setCliente(null)}
          >
            Cambiar
          </button>
        </div>
      )}
    </div>
  )
}

export default FormCliente