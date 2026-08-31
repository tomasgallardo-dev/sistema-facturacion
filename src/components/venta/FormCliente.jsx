// FormCliente.jsx: Interfaz para seleccionar un cliente existente o crear uno rápido.
// Conecta con useClienteStore (catálogo global en Supabase) y useCarritoStore (venta actual).
// Maneja sus propios estilos mediante FormCliente.css.
import { useState, useEffect } from 'react';
import useCarritoStore from '../../store/useCarritoStore';
import useClienteStore from '../../store/useClienteStore';
import './FormCliente.css';

const FormCliente = () => {
    // El carrito ahora SOLO maneja al cliente seleccionado para la venta actual
    const { cliente, setCliente } = useCarritoStore();
    
    // El store de clientes maneja el catálogo maestro y la conexión a Supabase
    const { clientes, agregarCliente, fetchClientes } = useClienteStore();

    // Disparador: Al cargar este componente en pantalla, vamos a buscar los clientes
    useEffect(() => {
        fetchClientes();
    }, []);

    const [modoNuevo, setModoNuevo] = useState(false);
    const [nuevoCliente, setNuevoCliente] = useState({
        nombre: '',
        cuit: '',
        condicionIva: 'Consumidor Final',
        tipoComprobante: 'Factura B',
    });

    const handleSeleccionar = (e) => {
        const id = Number(e.target.value);
        const encontrado = clientes.find((c) => c.id === id);
        setCliente(encontrado || null); 
    };

    const handleNuevoCliente = (e) => {
        const { name, value } = e.target;
        setNuevoCliente((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleConfirmarNuevo = () => {
        if (!nuevoCliente.nombre) return;
        
        // Guardamos el cliente en el catálogo maestro
        const clienteCreado = {
            ...nuevoCliente,
            id: Date.now(), // Simulación temporal de ID único
        };
        agregarCliente(clienteCreado);
        
        // Y lo seleccionamos automáticamente para la venta actual
        setCliente(clienteCreado);
        setModoNuevo(false);
    };

    return (
        <div className="form-cliente">
            {!modoNuevo ? (
                <div className="form-cliente-selector">
                    <div className="form-cliente-select-wrap">
                        <span className="form-cliente-icon">👤</span>
                        <select
                            onChange={handleSeleccionar}
                            value={cliente?.id || ''}
                            className="form-cliente-select"
                        >
                            <option value="">Seleccioná un cliente...</option>
                            {clientes.map(c => (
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
                <div className="form-cliente-nuevo">
                    <h3 className='form-cliente-titulo'>Nuevo cliente</h3>

                    <div className="form-cliente-grid">
                        <div className="form-campo">
                            <label>Nombre / Razon social</label>
                            <input
                                type="text"
                                name="nombre"
                                value={nuevoCliente.nombre}
                                onChange={handleNuevoCliente}
                                placeholder="Garcia, Juan Carlos"
                            />
                        </div>

                        <div className="form-campo">
                            <label>CUIT / DNI</label>
                            <input
                                type="text"
                                name="cuit"
                                value={nuevoCliente.cuit}
                                onChange={handleNuevoCliente}
                                placeholder="20-12345678-9"
                            />
                        </div>

                        <div className="form-campo">
                            <label>Condición IVA</label>
                            <select
                                name="condicionIva"
                                value={nuevoCliente.condicionIva}
                                onChange={handleNuevoCliente}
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
                                value={nuevoCliente.tipoComprobante}
                                onChange={handleNuevoCliente}
                            >
                                <option>Factura B</option>
                                <option>Factura A</option>
                                <option>Ticket</option>
                            </select>
                        </div>
                    </div>

                    <div className="form-cliente-acciones">
                        <button
                            className="btn-cancelar"
                            onClick={() => setModoNuevo(false)}
                        >
                            Cancelar
                        </button>
                        <button
                            className="btn-confirmar"
                            onClick={handleConfirmarNuevo}
                            disabled={!nuevoCliente.nombre}
                        >
                            Confirmar
                        </button>
                    </div>
                </div>
            )}

            {cliente && (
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
    );
};

export default FormCliente;