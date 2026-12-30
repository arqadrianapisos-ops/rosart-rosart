export default function InfoCompra() {
  const box = {
    border: "1px solid #eee",
    borderRadius: 16,
    padding: 16,
    background: "#fff",
    boxShadow: "0 10px 22px rgba(0,0,0,.06)",
  }

  const grid = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))",
    gap: 12,
    marginTop: 10,
  }

  const item = {
    border: "1px solid #f0f0f0",
    borderRadius: 14,
    padding: 12,
    display: "grid",
    gap: 6,
  }

  const title = { fontWeight: 700 }

  return (
    <section style={box} aria-label="Información de compra">
      <h3 style={{ margin: 0 }}>Información de compra</h3>

      <div style={grid}>
        <div style={item}>
          <div style={title}>🚚 Envíos</div>
          <div>
            Entregas en Barcelona y alrededores. Hasta 3 km: 3 €; más de 3 y hasta 8 km: 5 €; más de 8 km: consultar. Distancias orientativas desde nuestra ubicación, cerca de la estación de Barcelona Sants. Tarifa y horario se confirman por WhatsApp.
          </div>
        </div>
        <div style={item}>
          <div style={title}>Envíos a España y Europa</div>
          <div>Por Correos o empresa de transporte, según destino y producto. Gastos de envío a cargo del cliente; tarifa y plazo previa consulta.</div>
        </div>

        <div style={item}>
          <div style={title}>💳 Formas de pago</div>
          <div>
            Consulta las formas de pago al confirmar tu pedido.
          </div>
        </div>

        <div style={item}>
          <div style={title}>🛍️ Pedidos</div>
          <div>
            Confirma la disponibilidad y los detalles de tu pedido por WhatsApp. Productos personalizados: preparación de 48 h. Entregas urgentes: consultar disponibilidad.
          </div>
        </div>
      </div>
    </section>
  )
}
