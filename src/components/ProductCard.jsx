import { useRef, useState } from "react"
import { Link } from "react-router-dom"
import { formatEUR, whatsappUrl } from "../data/commerce.js"

export default function ProductCard({ product, onAdd, currentQty = 0, detail = false }) {
  const [selected, setSelected] = useState(0)
  const dialogRef = useRef(null)
  const photos = product.photos
  const currentPhoto = photos[selected] || product.image
  const canAdd = product.stock > currentQty
  return (
    <article className={"homeCard catalogCard" + (detail ? " catalogCard--detail" : "")}>
      <button className="catalogPhotoButton" type="button" aria-label={"Ampliar foto de " + product.name}
        onClick={() => dialogRef.current?.showModal()}>
        <img className="homeCard__img catalogPhoto" src={currentPhoto}
          alt={product.name + " · foto " + (selected + 1)} loading={detail ? "eager" : "lazy"} />
        <span className="catalogZoomIcon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
            <circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4M10.5 7.5v6M7.5 10.5h6"/>
          </svg>
        </span>
      </button>
      <dialog className="catalogLightbox" ref={dialogRef} aria-label={"Fotografía ampliada de " + product.name}
        onClick={e => { if (e.target === e.currentTarget) dialogRef.current?.close() }}>
        <div className="catalogLightbox__content">
          <button type="button" className="catalogLightbox__close" aria-label="Cerrar foto ampliada" onClick={() => dialogRef.current?.close()}>×</button>
          <img src={currentPhoto} alt={product.name + " · foto " + (selected + 1)} loading="lazy" />
        </div>
      </dialog>
      {photos.length > 1 && (
        <div className="catalogThumbs" aria-label="Fotografías del producto">
          {photos.map((photo, index) => (
            <button type="button" key={photo} aria-label={"Ver foto " + (index + 1)}
              aria-pressed={selected === index} onClick={() => setSelected(index)}>
              <img src={photo} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      )}
      <div className="homeCard__body">
        <small>{product.category}</small>
        {detail ? (
          <h1 className="homeCard__title">{product.name}</h1>
        ) : (
          <h3 className="homeCard__title"><Link to={"/productos?destacado=" + encodeURIComponent(product.id)}>{product.name}</Link></h3>
        )}
        <p className="homeCard__text">{product.description}</p>
        {product.dimensions && <p className="catalogDetails">Medidas: {product.dimensions}</p>}
        <p className="catalogDetails">
          {product.stock > 0 ? `En stock: ${product.stock} ${product.stock === 1 ? "unidad" : "unidades"}` : product.madeToOrder ? "Por encargo" : "Agotado"}
          {product.madeToOrder && <><br />{(product.stock > 0 ? "Por encargo: " : "Preparación: ") + (product.leadHours ?? 48) + " h"}</>}
        </p>
        <div className="homeCard__footer">
          <div>
            {product.price < product.regularPrice && <del style={{display:"block",fontSize:14,color:"#777"}}>{formatEUR(product.regularPrice)}</del>}
            <strong className="pPrice">{formatEUR(product.price)}</strong>
          </div>
          <div className="catalogActions">
            <a className="pAddBtn catalogWhatsApp" href={whatsappUrl("Hola Rosart, me interesa " + product.name + ". Quisiera consultar disponibilidad, opciones y envío.")} target="_blank" rel="noopener noreferrer">
              Consultar por WhatsApp
            </a>
            <button className="pAddBtn" type="button" disabled={!canAdd} onClick={onAdd}>
              {canAdd ? "Añadir al carrito" : product.stock ? "Máximo disponible" : product.madeToOrder ? "Disponible por encargo" : "Agotado"}
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}
