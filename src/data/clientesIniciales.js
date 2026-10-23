// clientesIniciales.js
// Datos seed históricos de clientes de la demo; ya no los llama ningún archivo.

const clientesIniciales = [
    {
        id: 1,
        nombre: 'Garcia, Juan Carlos',
        cuit: '20-12345678-9',
        condicionIva: 'Responsable Inscripto',
        tipoComprobante: 'Factura A',
        direccion: 'San Martin 456, Corrientes'
    },
    {
        id: 2,
        nombre: 'López, María Elena',
        cuit: '27-87654321-3',
        condicionIva: 'Consumidor Final',
        tipoComprobante: 'Factura B',
        direccion: 'Av. Costanera 123, Corrientes'
    },
    {
        id: 3,
        nombre: 'Distribuidora El Sur SRL',
        cuit: '30-99887766-5',
        condicionIva: 'Responsable Inscripto',
        tipoComprobante: 'Factura A',
        direccion: 'Ruta 12 Km 5, Corrientes'
    },
    {
        id: 4,
        nombre: 'Consumidor Final',
        cuit: '-',
        condicionIva: 'Consumidor Final',
        tipoComprobante: 'Factura B',
        direccion: '-'
    }
]

export default clientesIniciales