
import { Link } from "react-router-dom"

export default function Home() {
  return (
    <>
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
      </section>

      {/* QUIÉNES SOMOS */}
      <section className="about">
        <h2 className="sectionTitle">Quiénes somos</h2>

        <p className="about__text">
          En <strong>Rosart Barcelona</strong> diseñamos regalos artesanales: rosas eternas, cajas de regalo y detalles para ocasiones especiales.
        </p>

        <p className="about__highlight">
          “Aniversarios, Cumpleaños, Eventos especiales”
        </p>

        <p className="about__text">
          Creemos en la belleza duradera y en el cuidado por cada detalle.
        </p>

        <p className="about__text">
          <strong>Regala amor</strong> con detalles hechos a mano y pensados para perdurar.
        </p>

        <div className="badges">
          <span>Elaboración artesanal</span>
          <span>Entregas en Barcelona</span>
          <span>Pedidos por WhatsApp</span>
        </div>
      </section>
    </>
  )
}
