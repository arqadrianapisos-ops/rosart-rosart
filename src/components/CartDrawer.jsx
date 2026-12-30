import { useState } from "react"
import { useCart } from "../context/useCart.js"
import { formatEUR, lineTotal, whatsappUrl } from "../data/commerce.js"

const shippingZones = [
  { id: "local", label: "Hasta 3 km", fee: 3, color: "#7bad79" },
  { id: "near", label: "Más de 3 y hasta 8 km", fee: 5, color: "#78a9cc" },
  { id: "outside", label: "Más de 8 km", fee: null, color: "#d9a34d" },
]

const carrierZone = { id: "carrier", label: "Envíos a España y Europa", fee: null, color: "#b47d8c" }

export default function CartDrawer({ open, onClose }) {
  const { items, incrementQty, decrementQty, removeFromCart, clearCart, total } = useCart()

  const [zoneId, setZoneId] = useState("")
  const zone = [...shippingZones, carrierZone].find(z => z.id === zoneId)
  const fee = zone?.fee ?? null
  const estimatedTotal = fee === null ? null : Math.round((total + fee) * 100) / 100

  if (!open) return null

  return (
    <>
      <div style={styles.overlay} onClick={onClose} />

      <aside style={styles.drawer} role="dialog" aria-label="Carrito">
        <div style={styles.header}>
          <h3 style={{ margin: 0 }}>Tu carrito</h3>
          <button onClick={onClose} style={styles.iconBtn} aria-label="Cerrar" type="button">
            ✕
          </button>
        </div>

        {items.length === 0 ? (
          <p style={{ marginTop: 12 }}>No hay productos en el carrito.</p>
        ) : (
          <>
            <ul style={styles.list}>
              {items.map((i) => (
                <li key={i.id} style={styles.item}>
                  <img src={i.image} alt={i.name} style={styles.thumb} />

                  <div style={{ flex: 1 }}>
                    <strong style={{ display: "block" }}>{i.name}</strong>

                    <small style={{ display: "block", marginTop: 2 }}>
                      {formatEUR(i.price)} · Subtotal: {formatEUR(lineTotal(i.price, i.qty))}
                    </small>

                    {/* Controles de cantidad */}
                    <div style={styles.qtyRow}>
                      <button
                        type="button"
                        onClick={() => decrementQty(i.id)}
                        style={styles.qtyBtn}
                        aria-label="Restar"
                      >
                        −
                      </button>

                      <span style={styles.qtyValue}>{i.qty}</span>

                      <button
                        type="button"
                        onClick={() => incrementQty(i.id)}
                        disabled={i.qty >= i.stock}
                        style={styles.qtyBtn}
                        aria-label="Sumar"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <button
                    onClick={() => removeFromCart(i.id)}
                    style={styles.removeBtn}
                    type="button"
                  >
                    Quitar
                  </button>
                </li>
              ))}
            </ul>

            <div style={styles.footer}>
              <div style={styles.totalRow}>
                <strong>Subtotal de productos</strong>
                <strong>{formatEUR(total)}</strong>
              </div>

              <p style={{fontSize:12,color:"#555",margin:"0 0 10px"}}>Todos los precios incluyen los impuestos aplicables. Los gastos de envío se calculan por separado.</p>
              <fieldset style={styles.shipping}>
                <legend style={styles.shippingTitle}>Entregas locales · Barcelona</legend>
                {shippingZones.map(z => (
                  <label key={z.id} style={styles.zoneRow}>
                    <input type="radio" name="rosart-shipping-zone" value={z.id} checked={zoneId === z.id}
                      onChange={() => setZoneId(z.id)} style={{ accentColor: "#7a3c3c" }} />
                    <span aria-hidden="true" style={{ ...styles.zoneDot, background: z.color }} />
                    <span style={{ flex: 1 }}>{z.label}</span>
                    <strong>{z.fee === null ? "Consultar" : formatEUR(z.fee)}</strong>
                  </label>
                ))}
                <small style={styles.shippingNote}>Distancias orientativas desde nuestra zona de referencia, cerca de la estación de Barcelona Sants. Confirmamos la tarifa según la dirección de entrega.</small>
              </fieldset>
              <fieldset style={styles.shipping}>
                <legend style={styles.shippingTitle}>Envíos a España y Europa</legend>
                <label style={styles.zoneRow}>
                  <input type="radio" name="rosart-shipping-zone" value={carrierZone.id} checked={zoneId === carrierZone.id} onChange={() => setZoneId(carrierZone.id)} style={{accentColor:"#7a3c3c"}} />
                  <span style={{flex:1}}>Correos o empresa de transporte</span><strong>Consultar</strong>
                </label>
                <small style={styles.shippingNote}>Envío a cargo del cliente. Confirmamos disponibilidad, precio y plazo según destino, código postal, peso y producto antes del pedido.</small>
              </fieldset>

              <div style={styles.totalRow} aria-live="polite">
                <strong>Envío</strong>
                <span>{fee === null ? "Por confirmar" : formatEUR(fee)}</span>
              </div>
              <div style={styles.totalRow} aria-live="polite">
                <strong>Total estimado</strong>
                <strong>{estimatedTotal === null ? "Por confirmar" : formatEUR(estimatedTotal)}</strong>
              </div>
              <p style={{ fontSize: 13, margin: "8px 0 12px" }}>
                Confirmamos disponibilidad, dirección, horario de entrega, tarifa definitiva y forma de pago por WhatsApp. Preparación de productos personalizados: 48 h. Entregas urgentes: consultar disponibilidad. Los envíos fuera de las zonas locales están sujetos a disponibilidad, restricciones y presupuesto previo. No se realizará ningún cobro aquí.
              </p>

              <div style={styles.actions}>
                <button onClick={() => { clearCart(); setZoneId("") }} style={styles.secondary} type="button">
                  Vaciar
                </button>

                <a
                  style={styles.primary}
                  href={whatsappUrl(
                    "Hola Rosart, quisiera solicitar este pedido:\n\n" +
                    items.map(x => "• " + x.name + " ×" + x.qty + " = " + formatEUR(lineTotal(x.price,x.qty))).join("\n") +
                    "\n\nTotal de productos: " + formatEUR(total) +
                    "\nZona de entrega: " + (zone?.label || "Por confirmar") + "\nEnvío estimado: " + (fee === null ? "Por confirmar" : formatEUR(fee)) + (estimatedTotal === null ? "" : "\nTotal estimado: " + formatEUR(estimatedTotal)) + "\n¿Podemos confirmar disponibilidad, país, código postal, dirección de entrega y pago?"
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Solicitar por WhatsApp
                </a>
              </div>
            </div>
          </>
        )}
      </aside>
    </>
  )
}

const styles = {
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,.35)",
    zIndex: 200,
  },
  drawer: {
    position: "fixed",
    top: 0,
    right: 0,
    height: "100dvh",
    width: "min(420px, 92vw)",
    background: "#fff",
    zIndex: 201,
    padding: 16,
    display: "flex",
    flexDirection: "column",
    boxShadow: "-10px 0 30px rgba(0,0,0,.15)",
    overflowY: "auto",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    paddingBottom: 12,
    borderBottom: "1px solid #eee",
  },
  iconBtn: {
    border: "1px solid #ddd",
    background: "white",
    borderRadius: 10,
    padding: "6px 10px",
    cursor: "pointer",
  },
  list: {
    listStyle: "none",
    padding: 0,
    margin: "12px 0",
    display: "grid",
    alignContent: "start",
    gap: 12,
    flex: "0 0 auto",
  },
  item: {
    display: "flex",
    gap: 10,
    alignItems: "center",
    border: "1px solid #eee",
    borderRadius: 12,
    padding: 10,
  },
  thumb: {
    width: 54,
    height: 54,
    objectFit: "cover",
    borderRadius: 10,
    border: "1px solid #eee",
  },
  qtyRow: {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    marginTop: 8,
    border: "1px solid #eee",
    borderRadius: 999,
    padding: "4px 8px",
  },
  qtyBtn: {
    border: "1px solid #ddd",
    background: "white",
    borderRadius: 999,
    width: 30,
    height: 30,
    cursor: "pointer",
    fontWeight: 800,
  },
  qtyValue: {
    minWidth: 18,
    textAlign: "center",
    fontWeight: 700,
  },
  removeBtn: {
    border: "1px solid #ddd",
    background: "white",
    borderRadius: 10,
    padding: "8px",
    cursor: "pointer",
  },
  footer: {
    borderTop: "1px solid #eee",
    paddingTop: 12,
    marginTop: "auto",
  },
  shipping: {
    border: "1px solid #e8dfdf",
    borderRadius: 12,
    margin: "10px 0 14px",
    padding: "8px 10px 10px",
    minWidth: 0,
  },
  shippingTitle: { fontWeight: 700, color: "#7a3c3c", padding: "0 5px" },
  zoneRow: { display: "flex", alignItems: "center", gap: 7, padding: "9px 0", cursor: "pointer", fontSize: 14 },
  zoneDot: { width: 10, height: 10, flex: "0 0 10px", borderRadius: "50%" },
  shippingNote: { display: "block", color: "#555", fontSize: 12, marginTop: 4 },
  totalRow: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  actions: {
    display: "grid",
    gridTemplateColumns: "1fr 2fr",
    gap: 10,
  },
  secondary: {
    border: "1px solid #d7b4bd",
    background: "#f6eaed",
    color: "#692f3b",
    borderRadius: 10,
    padding: "10px 12px",
    cursor: "pointer",
  },
  primary: {
    textDecoration: "none",
    textAlign: "center",
    border: "1px solid #b4cbb9",
    background: "#e4eee6",
    color: "#285b40",
    borderRadius: 10,
    padding: "10px 12px",
    cursor: "pointer",
  },
}
