// Datos de contacto para la tienda de Barcelona.
export const WHATSAPP = "34633932163"
const eur = new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR", minimumFractionDigits: 2 })
export const formatEUR = amount => eur.format(amount)
export const lineTotal = (price, qty) => Math.round(price * 100) * qty / 100
export const whatsappUrl = (message = "") =>
  "https://wa.me/" + WHATSAPP + (message ? "?text=" + encodeURIComponent(message) : "")
