// ClientesPage.jsx
// Página de gestión de clientes.
// Muestra la lista de clientes y permite crear/editar mediante un modal.

import { useState } from 'react'
import ListaClientes from '../../public/components/clientes/ListaClientes'
import FormNuevoCliente from '../../public/components/clientes/FormNuevoCliente'

const ClientesPage = () => {
  // Controla si el modal está abierto
  const [mostrarForm, setMostrarForm] = useState(false)
  // Cliente seleccionado para editar (null = alta nueva)
  const [clienteEditar, setClienteEditar] = useState(null)

  const handleNuevo = () => {
    setClienteEditar(null)
    setMostrarForm(true)
  }

  const handleEditar = (cliente) => {
    setClienteEditar(cliente)
    setMostrarForm(true)
  }

  return (
    <div className="clientes-page">
      <ListaClientes onNuevo={handleNuevo} onEditar={handleEditar} />

      {mostrarForm && (
        <FormNuevoCliente
          cliente={clienteEditar}
          onCerrar={() => setMostrarForm(false)}
        />
      )}
    </div>
  )
}

export default ClientesPage

