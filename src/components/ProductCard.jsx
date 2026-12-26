import { useState } from "react"
const euros = n => new Intl.NumberFormat("es-ES", {style:"currency",currency:"EUR"}).format(n)
export default function ProductCard({ product, onAdd }) {
  const [selected,setSelected] = useState(0)
  const photos = product.gallery?.length ? product.gallery : product.image ? [product.image] : []
  const active = Number.isFinite(product.price) && !product.status
  return (
    <article className="homeCard" style={{display:"flex",flexDirection:"column",overflow:"hidden"}}>
      {photos.length ? <img className="homeCard__img" src={photos[selected] || photos[0]} alt={product.name} loading="lazy" style={{width:"100%",height:280,objectFit:"contain",background:"#f7f2ef"}} /> : <div style={{height:280,display:"grid",placeItems:"center",background:"#f7f2ef",color:"#6b514a"}}>Fotografía pendiente</div>}
      {photos.length>1 && <div style={{display:"flex",gap:8,padding:"8px 12px"}}>{photos.map((src,i)=><button type="button" key={src} onClick={()=>setSelected(i)} aria-label={"Ver foto "+(i+1)} aria-pressed={selected===i} style={{padding:2,background:"white",border:selected===i?"2px solid #986d65":"1px solid #ddd",borderRadius:5,cursor:"pointer"}}><img src={src} alt="" style={{width:50,height:50,objectFit:"cover",display:"block"}} /></button>)}</div>}
      <div className="homeCard__body" style={{flex:1,display:"flex",flexDirection:"column",gap:10}}>
        <h3 className="homeCard__title">{product.name}</h3>
        <p className="homeCard__text">{product.description}</p>
        {product.line && <p style={{fontWeight:600,fontSize:13,color:"#754f49"}}>{product.line}</p>}
        {product.dimensions && <p style={{fontSize:13}}>Medidas: {product.dimensions}</p>}
        {product.udora && <div style={{fontSize:13,background:"#f7f2ef",padding:10,borderRadius:6}}><a href={product.udora.url} target="_blank" rel="noopener noreferrer">Ficha de Udora</a><p style={{margin:"6px 0 0"}}>Referencia Udora (26/12/2026): {euros(product.udora.price)}{product.udora.discount!=null?" · con descuento "+euros(product.udora.discount):""}. Precio de esta web pendiente.</p></div>}
        {product.care && <p style={{fontSize:13,lineHeight:1.5,color:"#594a45"}}>{product.care}</p>}
        <p style={{fontWeight:600,marginTop:"auto"}}>{active?euros(product.price):product.proposedPrice!=null?euros(product.proposedPrice)+" · propuesta":product.status==="muestra"?"Muestra en preparación":"Precio por confirmar"}</p>
        {product.review && <details style={{fontSize:13,color:"#594a45",background:"#faf5f2",padding:10,borderRadius:6}}><summary style={{cursor:"pointer",fontWeight:600}}>Pendientes de revisión</summary><p>{product.review}</p></details>}
        {active && <button className="pAddBtn" type="button" onClick={onAdd}>Añadir al carrito</button>}
      </div>
    </article>
  )
}