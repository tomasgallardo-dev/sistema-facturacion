// ListaProveedores.jsx
// Componente que muestra la lista de proveedores registrados.
// Permite agregar, editar y eliminar proveedores.
// Los proveedores se manejan con estado local del componente (ListaProveedores),
// ya que en este sistema no se requiere persistencia.

import { useState } from 'react'
import './ListaProveedores.css'

// Estado inicial de un proveedor vacío
const proveedorVacio = {
  nombre: '',
  cuit: '',
  telefono: '',
  email: '',
}

// Datos de ejemplo de proveedores iniciales
const proveedoresIniciales = [
  { id: 1, nombre: 'Distribuidora Alimentos SA', cuit: '30-70123456-7', telefono: '3794-123456', email: 'ventas@distalimentos.com.ar' },
  { id: 2, nombre: 'Bebidas del Litoral SRL', cuit: '30-71123456-8', telefono: '3794-654321', email: 'contacto@bebidaslitoral.com.ar' },
  { id: 3, nombre: 'Limpieza Total S.A.', cuit: '30-72123456-9', telefono: '3794-987654', email: 'info@limpiezatotal.com.ar' },
]

const ListaProveedores = () => {
  // Estado local de proveedores
  const [proveedores, setProveedores] = useState(proveedoresIniciales)
  // Controla si el form está visible
  const [mostrarForm, setMostrarForm] = useState(false)
  // Proveedor en edición (null = alta nueva)
  const [proveedorEditar, setProveedorEditar] = useState(null)
  // Formulario en edición
  const [form, setForm] = useState(proveedorVacio)

  // Abrir el form en modo alta
  const handleNuevo = () => {
    setProveedorEditar(null)
    setForm(proveedorVacio)
    setMostrarForm(true)
  }

  // Abrir el form en modo edición
  const handleEditar = (proveedor) => {
    setProveedorEditar(proveedor)
    setForm(proveedor)
    setMostrarForm(true)
  }

  // Guardar (alta o edición)
  const handleGuardar = () => {
    if (!form.nombre.trim()) return

    if (proveedorEditar) {
      // Edición: mapeamos y reemplazamos los datos
      setProveedores((prev) =>
        prev.map((p) => (p.id === proveedorEditar.id ? { ...p, ...form } : p))
      )
    } else {
      // Alta: agregamos con id nuevo
      setProveedores((prev) => [...prev, { ...form, id: Date.now() }])
    }
    setMostrarForm(false)
  }

  // Eliminar proveedor
  const handleEliminar = (id) => {
    setProveedores((prev) => prev.filter((p) => p.id !== id))
  }

  // Manejar cambios en los inputs
  const handleCambio = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  return (
    <div className="lista-proveedores">
      <div className="lista-proveedores-header">
        <h2>Proveedores</h2>
        <button className="btn-nuevo-proveedor" onClick={handleNuevo}>
          + Nuevo proveedor
        </button>
      </div>

      {mostrarForm && (
        <div className="form-proveedor">
          <h3>{proveedorEditar ? 'Editar proveedor' : 'Nuevo proveedor'}</h3>

          <div className="form-proveedor-grid">
            <div className="form-campo">
              <label>Nombre *</label>
              <input
                type="text"
                name="nombre"
                value={form.nombre}
                onChange={handleCambio}
                placeholder="Distribuidora Alimentos SA"
              />
            </div>

            <div className="form-campo">
              <label>CUIT</label>
              <input
                type="text"
                name="cuit"
                value={form.cuit}
                onChange={handleCambio}
                placeholder="30-70123456-7"
              />
            </div>

            <div className="form-campo">
              <label>Teléfono</label>
              <input
                type="text"
                name="telefono"
                value={form.telefono}
                onChange={handleCambio}
                placeholder="3794-123456"
              />
            </div>

            <div className="form-campo">
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleCambio}
                placeholder="ventas@proveedor.com.ar"
              />
            </div>
          </div>

          <div className="form-proveedor-acciones">
            <button className="btn-cancelar" onClick={() => setMostrarForm(false)}>
              Cancelar
            </button>
            <button
              className="btn-confirmar"
              onClick={handleGuardar}
              disabled={!form.nombre.trim()}
            >
              {proveedorEditar ? 'Guardar cambios' : 'Crear proveedor'}
            </button>
          </div>
        </div>
      )}

      {proveedores.length === 0 ? (
        <div className="lista-proveedores-vacio">
          No hay proveedores registrados.
        </div>
      ) : (
        <table className="tabla-proveedores">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>CUIT</th>
              <th>Teléfono</th>
              <th>Email</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {proveedores.map((proveedor) => (
              <tr key={proveedor.id}>
                <td>{proveedor.nombre}</td>
                <td>{proveedor.cuit}</td>
                <td>{proveedor.telefono}</td>
                <td>{proveedor.email}</td>
                <td className="col-acciones">
                  <button
                    className="btn-editar"
                    title="Editar proveedor"
                    onClick={() => handleEditar(proveedor)}
                  >
                    ✏️
                  </button>
                  <button
                    className="btn-eliminar"
                    title="Eliminar proveedor"
                    onClick={() => handleEliminar(proveedor.id)}
                  >
                    🗑
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

export default ListaProveedores

