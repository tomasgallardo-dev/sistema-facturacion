// ClientesPage.jsx
// Página de gestión de clientes: listado + alta/edición a través de ClienteForm.
// Se conecta con: components/clientes/ListaClientes.jsx y components/clientes/ClienteForm.jsx.

import { useState } from 'react'
import ListaClientes from '../components/clientes/ListaClientes'
import ClienteForm from '../components/clientes/ClienteForm'
import '../App.css'

const ClientesPage = () => {
  const [mostrarForm, setMostrarForm] = useState(false)
  const [clienteEditar, setClienteEditar] = useState(null)

  return (
    <div className="clientes-page">
      <ListaClientes
        onNuevo={() => {
          setClienteEditar(null)
          setMostrarForm(true)
        }}
        onEditar={(cliente) => {
          setClienteEditar(cliente)
          setMostrarForm(true)
        }}
      />

      {mostrarForm && (
        <ClienteForm
          cliente={clienteEditar}
          onGuardar={() => setMostrarForm(false)}
          onCerrar={() => setMostrarForm(false)}
        />
      )}
    </div>
  )
}

export default ClientesPage