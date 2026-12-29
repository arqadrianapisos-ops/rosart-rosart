import { whatsappUrl } from '../data/commerce.js'

export default function WhatsappButton() {
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsappBtn"
      aria-label="WhatsApp"
    >
      💬
    </a>
  )
}
