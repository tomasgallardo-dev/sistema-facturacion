const IVA = 0.21
const DESCUENTO = 0.10

const calcularTotales = (items) => {
    const subtotal = items.reduce (
        (acumulado, item) => acumulado + item.precio * item.cantidad, 0
    )

    const descuento = subtotal* DESCUENTO
    const baseConDescuento = subtotal - descuento
    const iva = baseConDescuento * IVA
    const total = baseConDescuento + iva

    return { subtotal, descuento, iva, total }
}

export default calcularTotales