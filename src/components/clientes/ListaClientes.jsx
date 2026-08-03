// ListaClientes.jsx
// Componente que muestra la tabla de clientes registrados.
// Incluye acciones de editar y eliminar, y un botón para crear un cliente nuevo.
// Recibe "onNuevo" (para abrir el form de alta) y "onEditar" (para editar).

import useClienteStore from '../../../src/store/useClienteStore'
import './ListaClientes.css'

const ListaClientes = ({ onNuevo, onEditar }) => {
  // Traemos los clientes y la acción de eliminar del store
  const { clientes, eliminarCliente } = useClienteStore()

  return (
    <div className="lista-clientes">
      <div className="lista-clientes-header">
        <h2>Clientes registrados</h2>
        <button className="btn-nuevo-cliente" onClick={onNuevo}>
          + Nuevo cliente
        </button>
      </div>

      {/* Si no hay clientes, mostramos un mensaje vacío */}
      {clientes.length === 0 ? (
        <div className="lista-clientes-vacio">
          No hay clientes registrados todavía.
        </div>
      ) : (
        <table className="tabla-clientes">
          <thead>
            <tr>
              <th>Nombre / Razón social</th>
              <th>CUIT / DNI</th>
              <th>Condición IVA</th>
              <th>Comprobante</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {clientes.map((cliente) => (
              <tr key={cliente.id}>
                <td>{cliente.nombre}</td>
                <td>{cliente.cuit}</td>
                <td>{cliente.condicionIva}</td>
                <td>{cliente.tipoComprobante}</td>
                <td className="col-acciones">
                  <button
                    className="btn-editar"
                    title="Editar cliente"
                    onClick={() => onEditar(cliente)}
                  >
                    ✏️
                  </button>
                  <button
                    className="btn-eliminar"
                    title="Eliminar cliente"
                    onClick={() => eliminarCliente(cliente.id)}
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

export default ListaClientes

