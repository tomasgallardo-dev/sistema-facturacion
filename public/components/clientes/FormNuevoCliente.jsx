// FormNuevoCliente.jsx
// Formulario para crear o editar un cliente.
// - Si recibe "cliente" (objeto) -> modo edicion.
// - Si recibe "cliente=null" -> modo alta.
// Al confirmar guarda en useClienteStore y avisa al padre con onCerrar().

import { useState } from 'react'
import useClienteStore from '../../../src/store/useClienteStore'
import './FormNuevoCliente.css'

// Estado inicial de un cliente vacio
const clienteVacio = {
  nombre: '',
  cuit: '',
  condicionIva: 'Consumidor Final',
  tipoComprobante: 'Factura B',
  direccion: '',
}

const FormNuevoCliente = ({ cliente, onCerrar }) => {
  // Si viene "cliente" es edicion, sino es alta
  const esEdicion = !!cliente

  const { agregarCliente, editarCliente } = useClienteStore()

  // Estado del formulario
  const [form, setForm] = useState(cliente || clienteVacio)

  // Manejador generico de cambios en inputs/selects
  const handleCambio = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  // Guardar: si no hay nombre, no hace nada
  const handleGuardar = () => {
    if (!form.nombre.trim()) return

    if (esEdicion) {
      editarCliente(cliente.id, form)
    } else {
      agregarCliente(form)
    }
    onCerrar()
  }

  return (
    <div className="form-cliente-modal">
      <div className="form-cliente-modal-contenido">
        <div className="form-cliente-modal-header">
          <h3>{esEdicion ? 'Editar cliente' : 'Nuevo cliente'}</h3>
          <button className="form-cliente-modal-cerrar" onClick={onCerrar}>
            X
          </button>
        </div>

        <div className="form-cliente-modal-body">
          <div className="form-campo">
            <label>Nombre / Razon social *</label>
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
            <label>Condicion IVA</label>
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
            <label>Direccion</label>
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
            disabled={!form.nombre.trim()}
          >
            {esEdicion ? 'Guardar cambios' : 'Crear cliente'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default FormNuevoCliente