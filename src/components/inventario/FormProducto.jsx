import { useState } from 'react'
import useProductoStore from '../../store/useProductoStore'
import './FormProducto.css'

const FormProducto = ({ producto, onCerrar }) => {
    //modo edicion o creacion
    const esEdicion = producto !== undefined
    //acciones del store
    const { agregarProducto, editarProducto } = useProductoStore()
    //estado del form
    const [form, setForm] = useState (
        producto || {
            nombre: '',
            precio: 0,
            categoria: '',
            stock: 0,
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
            />
            <input 
                name='precio'
                value={form.precio}
                onChange={handleForm}
            />
            <input 
                name='categoria'
                value={form.categoria}
                onChange={handleForm}
            />
            <input 
                name='stock'
                value={form.stock}
                onChange={handleForm}
            />
            <input 
                name='codigo'
                value={form.codigo}
                onChange={handleForm}
            />
            <button onClick={onCerrar}>Cancelar</button>
                <button onClick={handleConfirmar}>
                    {esEdicion ? 'Guardar cambios' : 'Crear producto'}
                </button>
        </div>
    )
}

export default FormProducto