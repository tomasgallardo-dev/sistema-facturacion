// ClienteForm.jsx
// Formulario compartido de clientes (alta y edición), usado en la venta y en la página de clientes.
// Se conecta con: store/useClienteStore.js (agregarCliente y editarCliente).

import { useState } from 'react'
import useClienteStore from '../../store/useClienteStore'
import './ClienteForm.css'

// Estado inicial de un cliente vacío
const clienteVacio = {
  nombre: '',
  cuit: '',
  condicionIva: 'Consumidor Final',
  tipoComprobante: 'Factura B',
  direccion: '',
}

const ClienteForm = ({ cliente = null, onGuardar, onCerrar }) => {
  const esEdicion = !!cliente
  const { agregarCliente, editarCliente } = useClienteStore()

  const [form, setForm] = useState(cliente || clienteVacio)
  const [guardando, setGuardando] = useState(false)

  // Manejador genérico de cambios en inputs/selects
  const handleCambio = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  // Guardar: si no hay nombre, no hace nada
  const handleGuardar = async () => {
    if (!form.nombre.trim() || guardando) return

    setGuardando(true)
    const persistido = esEdicion
      ? await editarCliente(cliente.id, form)
      : await agregarCliente(form)
    setGuardando(false)

    onGuardar(persistido)
  }

  return (
    <div className="form-cliente-modal">
      <div className="form-cliente-modal-contenido">
        <div className="form-cliente-modal-header">
          <h3>{esEdicion ? 'Editar cliente' : 'Nuevo cliente'}</h3>
          <button className="form-cliente-modal-cerrar" onClick={onCerrar}>
            ✕
          </button>
        </div>

        <div className="form-cliente-modal-body">
          <div className="form-campo">
            <label>Nombre / Razón social *</label>
            <input
              type="text"
              name="nombre"
              value={form.nombre}
              onChange={handleCambio}
              placeholder="Garcia, Juan Carlos"
              autoFocus
            />
          </div>

          <div className="form-campo">
            <label>CUIT / DNI</label>
            <input
              type="text"
              name="cuit"
              value={form.cuit}
              onChange={handleCambio}
              placeholder="20-12345678-9"
            />
          </div>

          <div className="form-campo">
            <label>Condición IVA</label>
            <select
              name="condicionIva"
              value={form.condicionIva}
              onChange={handleCambio}
            >
              <option>Consumidor Final</option>
              <option>Responsable Inscripto</option>
              <option>Monotributista</option>
              <option>Exento</option>
            </select>
          </div>

          <div className="form-campo">
            <label>Tipo de comprobante</label>
            <select
              name="tipoComprobante"
              value={form.tipoComprobante}
              onChange={handleCambio}
            >
              <option>Factura B</option>
              <option>Factura A</option>
              <option>Ticket</option>
            </select>
          </div>

          <div className="form-campo">
            <label>Dirección</label>
            <input
              type="text"
              name="direccion"
              value={form.direccion}
              onChange={handleCambio}
              placeholder="San Martin 456, Corrientes"
            />
          </div>
        </div>

        <div className="form-cliente-modal-acciones">
          <button className="btn-cancelar" onClick={onCerrar}>
            Cancelar
          </button>
          <button
            className="btn-confirmar"
            onClick={handleGuardar}
            disabled={!form.nombre.trim() || guardando}
          >
            {guardando ? 'Guardando...' : esEdicion ? 'Guardar cambios' : 'Crear cliente'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ClienteForm