import { Link } from "react-router-dom"

export default function Footer() {
  return <footer className="legalFooter">
    <p>© {new Date().getFullYear()} Rosart · Barcelona</p>
    <nav aria-label="Información legal"><Link to="/aviso-legal">Aviso legal</Link><Link to="/privacidad">Privacidad</Link><Link to="/condiciones-compra">Condiciones de compra</Link><Link to="/cookies">Cookies</Link></nav>
  </footer>
}
