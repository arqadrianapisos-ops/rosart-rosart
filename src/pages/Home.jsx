
import { Link } from "react-router-dom"
import { products } from "../data/catalogo.js"
import { formatEUR, whatsappUrl } from "../data/commerce.js"

export default function Home() {
  const featured = products.find(p => p.featured && p.stock > 0)
  return (
    <>
      {featured && featured.stock > 0 && (
        <aside className="featuredOffer" aria-label="Producto destacado">
          <div className="featuredOffer__inner">
            <img className="featuredOffer__photo" src={featured.image} alt={featured.name} />
            <div className="featuredOffer__info">
              <span className="featuredOffer__label">Precio especial</span>
              <h2>{featured.featuredTitle || featured.name}</h2>
            </div>
            <strong className="featuredOffer__price">{formatEUR(featured.price)}</strong>
            <Link className="featuredOffer__cta" to={"/productos?destacado=" + encodeURIComponent(featured.id)}>Ver producto</Link>
          </div>
        </aside>
      )}

      {/* HERO */}
      <section className="hero">
        <div className="hero__overlay">
          <h1 className="hero__brand">Rosart</h1>
          <h2 className="hero__title">
            Regalos que <em>florecen</em> para siempre
          </h2>
          <p className="hero__subtitle">
            Detalles artesanales y elegantes para celebrar momentos que perduran.
          </p>

          <Link className="hero__cta" to="/productos">
            Ver catálogo
          </Link>
        </div>
        <div className="hero__visual">
          <img className="hero__photo" src="/img/catalogo/d8.jpeg" alt="Pasión Roja, caja de rosas de satén elaborada por Rosart" fetchPriority="high" />
        </div>
      </section>

      {/* QUIÉNES SOMOS */}
      <section className="about">
        <h2 className="sectionTitle">Quiénes somos</h2>

        <p className="about__text">
          En <strong>Rosart Barcelona</strong> diseñamos rosas eternas, cajas de regalo y recuerdos florales.
        </p>

        <p className="about__highlight">
          Aniversarios, cumpleaños y eventos especiales.
        </p>

        <p className="about__text">
          Creemos en la belleza duradera y en el cuidado por cada detalle.
        </p>

        <p className="about__text">
          <strong>Regala amor</strong> con creaciones hechas a mano y pensadas para perdurar.
        </p>

        <div className="badges serviceHighlights">
          <div className="serviceHighlight">
            <span className="serviceHighlight__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 20v-8M12 17c-4 0-7-2-8-6 4 0 7 2 8 6Zm0-3c3-4 6-5 8-5-.2 4-3 7-8 7"/>
                <path d="M12 12c-1-2-5-3-5-6 0-2 2-3 3-2 1-3 5-2 5 1 3-.1 4 3 2 5-1 1-3 2-5 2Z"/>
              </svg>
            </span>
            <strong>Elaboración artesanal</strong>
          </div>
          <div className="serviceHighlight">
            <span className="serviceHighlight__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 5h13v13H2zM15 10h4l3 4v4h-7"/>
                <circle cx="6" cy="18" r="2" fill="#f7f0f2"/><circle cx="18" cy="18" r="2" fill="#f7f0f2"/>
              </svg>
            </span>
            <span><strong>Entregas en Barcelona</strong><small style={{display:"block",fontWeight:400,lineHeight:1.4,marginTop:4}}>Envíos a España y Europa · consultar</small></span>
          </div>
          <a className="serviceHighlight serviceHighlight--whatsapp" href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
            <span className="serviceHighlight__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.7 11.6a8.6 8.6 0 0 1-12.8 7.5L3 20.5l1.5-4.8a8.6 8.6 0 1 1 16.2-4.1Z"/>
                <path d="M8.2 7.2c-.9.4-1.3 1.4-1 2.5.7 2.8 3.6 5.7 6.5 6.4 1 .3 2-.1 2.5-1l.4-.9-2.8-1.4-.9 1c-1.7-.7-2.9-2-3.7-3.6l1-1L8.9 6.9Z" fill="currentColor" stroke="none"/>
              </svg>
            </span>
            <span><strong>Pedidos por WhatsApp</strong><small style={{display:"block",fontWeight:400,lineHeight:1.4,marginTop:4}}>Desde cualquier lugar</small></span>
          </a>
        </div>
      </section>
    </>
  )
}
