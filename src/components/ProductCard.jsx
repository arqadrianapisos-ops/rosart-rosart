import { useState } from "react"
import { formatEUR, whatsappUrl } from "../data/commerce.js"

export default function ProductCard({ product, onAdd, currentQty = 0 }) {
  const [selected, setSelected] = useState(0)
  const photos = product.photos
  const canAdd = product.stock > currentQty
  return (
    <article className="homeCard catalogCard">
      <img className="homeCard__img catalogPhoto" src={photos[selected] || product.image}
        alt={product.name + " · foto " + (selected + 1)} loading="lazy" />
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
        <h3 className="homeCard__title">{product.name}</h3>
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
