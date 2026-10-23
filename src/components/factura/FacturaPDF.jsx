// FacturaPDF.jsx
// Documento PDF (react-pdf) de la factura: cliente, items, totales y empresa emisora.
// Se conecta con: lib/config.js (labels de medio de pago) y components/factura/ModalFacturaFinal.jsx (lo muestra y descarga).

import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";
import CONFIG from "../../lib/config";

const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontSize: 10,
    fontFamily: "Helvetica",
    color: "#1e293b",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 30,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#e2e8f0",
  },
  empresa: {
    fontSize: 18,
    fontFamily: "Helvetica-Bold",
    color: "#1a3a5c",
    marginBottom: 4,
  },
  empresaSubtitulo: {
    fontSize: 9,
    color: "#64748b",
  },
  facturaInfo: {
    alignItems: "flex-end",
  },
  facturaTipo: {
    fontSize: 14,
    fontFamily: "Helvetica-Bold",
    color: "#1a3a5c",
    marginBottom: 4,
  },
  facturaNum: {
    fontSize: 10,
    color: "#64748b",
    marginBottom: 2,
  },
  clienteSection: {
    marginBottom: 20,
    padding: 12,
    backgroundColor: "#f8fafc",
  },
  clienteTitulo: {
    fontSize: 9,
    color: "#64748b",
    marginBottom: 6,
    textTransform: "uppercase",
  },
  clienteNombre: {
    fontSize: 12,
    fontFamily: "Helvetica-Bold",
    marginBottom: 3,
  },
  clienteDetalle: {
    fontSize: 9,
    color: "#64748b",
    marginBottom: 2,
  },
  tabla: {
    marginBottom: 20,
  },
  tablaHeader: {
    flexDirection: "row",
    backgroundColor: "#1a3a5c",
    padding: 8,
    marginBottom: 1,
  },
  tablaHeaderText: {
    color: "white",
    fontSize: 9,
    fontFamily: "Helvetica-Bold",
  },
  tablaFila: {
    flexDirection: "row",
    padding: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#f1f5f9",
  },
  tablaFilaAlt: {
    flexDirection: "row",
    padding: 8,
    backgroundColor: "#f8fafc",
    borderBottomWidth: 1,
    borderBottomColor: "#f1f5f9",
  },
  tablaTexto: {
    fontSize: 9,
    color: "#1e293b",
  },
  colProducto: { flex: 3 },
  colCantidad: { flex: 1, alignItems: "center" },
  colPrecio: { flex: 1, alignItems: "flex-end" },
  colSubtotal: { flex: 1, alignItems: "flex-end" },
  totalesSection: {
    alignItems: "flex-end",
    marginBottom: 30,
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: 200,
    paddingVertical: 3,
  },
  totalLabel: {
    fontSize: 9,
    color: "#64748b",
  },
  totalValor: {
    fontSize: 9,
    color: "#1e293b",
  },
  totalFinalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: 200,
    paddingVertical: 6,
    borderTopWidth: 1,
    borderTopColor: "#1a3a5c",
    marginTop: 4,
  },
  totalFinalLabel: {
    fontSize: 12,
    fontFamily: "Helvetica-Bold",
    color: "#1a3a5c",
  },
  totalFinalValor: {
    fontSize: 12,
    fontFamily: "Helvetica-Bold",
    color: "#1a3a5c",
  },
  descuentoValor: {
    fontSize: 9,
    color: "#16a34a",
  },
  pagoSection: {
    marginBottom: 20,
  },
  pagoTexto: {
    fontSize: 9,
    color: "#64748b",
  },
  footer: {
    position: "absolute",
    bottom: 30,
    left: 40,
    right: 40,
    textAlign: "center",
    fontSize: 8,
    color: "#94a3b8",
    borderTopWidth: 1,
    borderTopColor: "#e2e8f0",
    paddingTop: 10,
  },
});

const FacturaPDF = ({ factura }) => {
  const { numero, fecha, items, cliente, totales, medioPago, empresa } = factura

  return (
    <Document>
      <Page size="A4" style={styles.page}>

        <View style={styles.header}>
          <View>
            <Text style={styles.empresa}>{empresa.nombre}</Text>
            <Text style={styles.empresaSubtitulo}>CUIT: {empresa.cuit}</Text>
            <Text style={styles.empresaSubtitulo}>{empresa.direccion}</Text>
          </View>
          <View style={styles.facturaInfo}>
            <Text style={styles.facturaTipo}>
              {cliente?.tipoComprobante || 'Factura B'}
            </Text>
            <Text style={styles.facturaNum}>N° {numero}</Text>
            <Text style={styles.facturaNum}>Fecha: {fecha}</Text>
          </View>
        </View>

        <View style={styles.clienteSection}>
          <Text style={styles.clienteTitulo}>Datos del cliente</Text>
          <Text style={styles.clienteNombre}>
            {cliente?.nombre || 'Consumidor Final'}
          </Text>
          <Text style={styles.clienteDetalle}>
            CUIT/DNI: {cliente?.cuit || '-'}
          </Text>
          <Text style={styles.clienteDetalle}>
            Condición IVA: {cliente?.condicionIva || 'Consumidor Final'}
          </Text>
        </View>

        <View style={styles.tabla}>
          <View style={styles.tablaHeader}>
            <Text style={[styles.tablaHeaderText, styles.colProducto]}>
              Producto
            </Text>
            <Text style={[styles.tablaHeaderText, styles.colCantidad]}>
              Cant.
            </Text>
            <Text style={[styles.tablaHeaderText, styles.colPrecio]}>
              Precio
            </Text>
            <Text style={[styles.tablaHeaderText, styles.colSubtotal]}>
              Subtotal
            </Text>
          </View>

          {items.map((item, index) => (
            <View
              key={item.id}
              style={index % 2 === 0 ? styles.tablaFila : styles.tablaFilaAlt}
            >
              <Text style={[styles.tablaTexto, styles.colProducto]}>
                {item.nombre}
              </Text>
              <Text style={[styles.tablaTexto, styles.colCantidad]}>
                {item.cantidad}
              </Text>
              <Text style={[styles.tablaTexto, styles.colPrecio]}>
                ${item.precio.toLocaleString('es-AR')}
              </Text>
              <Text style={[styles.tablaTexto, styles.colSubtotal]}>
                ${(item.precio * item.cantidad).toLocaleString('es-AR')}
              </Text>
            </View>
          ))}
        </View>

        <View style={styles.pagoSection}>
          <Text style={styles.pagoTexto}>
            Medio de pago: {CONFIG.medioPagoLabels[medioPago] || medioPago || 'Efectivo'}
          </Text>
        </View>

        <View style={styles.totalesSection}>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Subtotal</Text>
            <Text style={styles.totalValor}>
              ${totales.subtotal.toLocaleString('es-AR')}
            </Text>
          </View>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Descuento</Text>
            <Text style={styles.descuentoValor}>
              -${totales.descuento.toLocaleString('es-AR')}
            </Text>
          </View>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>IVA</Text>
            <Text style={styles.totalValor}>
              ${totales.iva.toLocaleString('es-AR')}
            </Text>
          </View>
          <View style={styles.totalFinalRow}>
            <Text style={styles.totalFinalLabel}>Total</Text>
            <Text style={styles.totalFinalValor}>
              ${totales.total.toLocaleString('es-AR')}
            </Text>
          </View>
        </View>

        <Text style={styles.footer}>
          {empresa.nombre} — {empresa.direccion} —
          Este comprobante no tiene validez fiscal
        </Text>

      </Page>
    </Document>
  )
}

export default FacturaPDF