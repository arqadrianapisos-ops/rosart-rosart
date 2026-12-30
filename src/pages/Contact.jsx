import { useState } from "react"
import { Link } from "react-router-dom"
import { whatsappUrl } from "../data/commerce.js"

export default function Contact() {
  const [name, setName] = useState("")
  const [message, setMessage] = useState("")
  function handleSubmit(event) {
    event.preventDefault()
    const text = "Hola Rosart, soy " + name.trim() + ".\n" + message.trim()
    window.open(whatsappUrl(text), "_blank", "noopener,noreferrer")
  }
  return (
    <section className="contact">
      <h2 className="sectionTitle">Contacto</h2>
      <div className="contact__grid">
        <div>
          <h3>Rosart Barcelona</h3>
          <p>Haz tu pedido desde cualquier lugar para entregar un regalo en Barcelona. También puedes consultarnos por envíos a otros destinos de España y Europa, personalización y disponibilidad.</p>
          <a className="pAddBtn contactWhatsApp" href={whatsappUrl()} target="_blank" rel="noopener noreferrer">Contactar por WhatsApp</a>
        </div>
        <form className="contact__form" onSubmit={handleSubmit}>
          <label htmlFor="contact-name">Nombre</label>
          <input id="contact-name" autoComplete="given-name" value={name} onChange={e => setName(e.target.value)} required />
          <label htmlFor="contact-message">Tu consulta</label>
          <textarea id="contact-message" value={message} onChange={e => setMessage(e.target.value)} rows={5} required />
          <button className="pAddBtn contactWhatsApp" type="submit">Abrir consulta en WhatsApp</button>
          <small>Se abrirá WhatsApp con tu mensaje preparado. Puedes revisarlo antes de enviarlo. Usamos tus datos para atender tu consulta y gestionar tu pedido. Consulta nuestra <Link to="/privacidad" style={{textDecoration:"underline"}}>política de privacidad</Link>.</small>
        </form>
      </div>
    </section>
  )
}
