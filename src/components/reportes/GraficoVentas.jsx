// GraficoVentas.jsx
// Gráfico de barras de ventas por día usando CSS puro (sin librerías).
// Recibe un arreglo de datos: [{ fecha, total, cantidad }]
// y muestra una barra por cada día con su monto.

import './GraficoVentas.css'

const GraficoVentas = ({ datos }) => {
  // Si no hay datos, mostramos un mensaje vacío
  if (!datos || datos.length === 0) {
    return (
      <div className="grafico-vacio">
        Sin datos de ventas para mostrar.
      </div>
    )
  }

  // Encontramos el valor máximo para escalar las barras
  const maxTotal = Math.max(...datos.map((d) => d.total), 1)

  return (
    <div className="grafico-ventas">
      <h3>Ventas por día</h3>

      <div className="grafico-barras">
        {datos.map((dia, index) => {
          // Altura proporcional de la barra (mínimo 4% para que se vea)
          const altura = Math.max((dia.total / maxTotal) * 100, 4)

          return (
            <div key={index} className="grafico-columna">
              <div className="grafico-barra-wrap" title={`$${dia.total.toLocaleString('es-AR')}`}>
                <div
                  className="grafico-barra"
                  style={{ height: `${altura}%` }}
                >
                  <span className="grafico-barra-valor">
                    ${dia.total.toLocaleString('es-AR')}
                  </span>
                </div>
              </div>
              <span className="grafico-barra-fecha">{dia.fecha}</span>
              <span className="grafico-barra-cantidad">
                {dia.cantidad} venta{dia.cantidad !== 1 ? 's' : ''}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default GraficoVentas

