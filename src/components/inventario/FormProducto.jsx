// FormProducto.jsx
// Formulario de alta/edición de producto (nombre, precio, categoría, stock y código).
// Se conecta con: store/useProductoStore.js (agregarProducto y editarProducto).

import { useState } from 'react'
import useProductoStore from '../../store/useProductoStore'
import './FormProducto.css'

const FormProducto = ({ producto, onCerrar }) => {
    //modo edicion o creacion
    const esEdicion = !!producto
    //acciones del store
    const { agregarProducto, editarProducto } = useProductoStore()
    //estado del form
    const [form, setForm] = useState (
        producto || {
            nombre: '',
            precio: '',
            categoria: '',
            stock: '',
            codigo: ''
        }
    )

    // handler de inputs
    const handleForm = (e) => {
        const { name, value } = e.target
        setForm((prev) => ({
            ...prev,
            [name]: value,
        }))
    }

    const handleConfirmar = () => {
        if (!form.nombre) return

        if (esEdicion) {
            editarProducto(producto.id, form)
        } else {
            agregarProducto(form)
        }
        onCerrar()

    }
    return (
        <div className="form-producto">
            <h3>{esEdicion ? 'Editar Producto' : 'Nuevo Producto'}</h3>

            <input
                name='nombre'
                value={form.nombre}
                onChange={handleForm}
                placeholder='Nombre del producto'
            />
            <input 
                name='precio'
                value={form.precio}
                onChange={handleForm}
                placeholder='Precio' 
                type='number'
            />
            <input 
                name='categoria'
                value={form.categoria}
                onChange={handleForm}
                placeholder='Categoria'
            />
            <input 
                name='stock'
                value={form.stock}
                onChange={handleForm}
                placeholder='Stock'
                type='number'
            />
            <input 
                name='codigo'
                value={form.codigo}
                onChange={handleForm}
                placeholder='Codigo de barras'
            />
            <div className="form-producto-acciones">
                    <button className="btn-cancelar" onClick={onCerrar}>
                    Cancelar
                    </button>
                <button className="btn-confirmar" onClick={handleConfirmar}>
                    {esEdicion ? 'Guardar cambios' : 'Crear producto'}
                </button>
            </div>
        </div>
    )
}

export default FormProducto