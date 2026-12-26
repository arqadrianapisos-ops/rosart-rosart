import { useState } from "react"
import products from "../data/products.json"
import ProductCard from "../components/ProductCard"
import { useCart } from "../context/useCart.js"
const groups=["Rosas y bombones","Rosas eternas","Celebraciones","Colección botánica","Bienestar","Recuerdos y joyería","Sant Jordi","Modelos anteriores"]
export default function Products() {
  const { addToCart } = useCart()
  const [filter,setFilter]=useState("Todos")
  const [showOld,setShowOld]=useState(false)
  const visible=groups.filter(g=>filter==="Todos"?g!=="Modelos anteriores"||showOld:g===filter)
  return (
    <section style={{padding:"28px 20px",maxWidth:1180,margin:"0 auto"}}>
      <h2 className="sectionTitle">Catálogo Rosart</h2>
      <p style={{textAlign:"center",color:"#685550",margin:"0 0 24px"}}>Colecciones artesanales · versión de revisión. Precios, disponibilidad y composiciones pendientes de confirmar.</p>
      <nav aria-label="Colecciones" style={{display:"flex",gap:8,flexWrap:"wrap",justifyContent:"center",marginBottom:30}}>
        {["Todos",...groups].map(g=><button type="button" key={g} aria-pressed={filter===g} onClick={()=>setFilter(g)} style={{border:"1px solid #c9aaa2",background:filter===g?"#754f49":"white",color:filter===g?"white":"#59413c",borderRadius:20,padding:"9px 14px",cursor:"pointer"}}>{g}</button>)}
      </nav>
      {visible.map(g=><section key={g} style={{marginBottom:40}}><h3 style={{fontFamily:"Georgia, serif",fontSize:25,color:"#59413c",margin:"0 0 20px"}}>{g}</h3><div style={grid}>{products.filter(p=>p.category===g).map(p=><ProductCard key={p.id} product={p} onAdd={()=>addToCart(p)}/>)}</div></section>)}
      {filter==="Todos" && <button type="button" onClick={()=>setShowOld(v=>!v)} style={{padding:"10px 16px",border:"1px solid #c9aaa2",borderRadius:6,background:"white",cursor:"pointer"}}>{showOld?"Ocultar modelos anteriores":"Revisar también los modelos anteriores"}</button>}
    </section>
  )
}
const grid={display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,260px),1fr))",gap:24}
