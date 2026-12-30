import { Link, useSearchParams } from "react-router-dom"
import { products } from "../data/catalogo.js"
import ProductCard from "../components/ProductCard"
import { useCart } from "../context/useCart.js"
import InfoCompra from "../components/InfoCompra.jsx"

export default function Products() {
  const { addToCart, items } = useCart()
  const [params] = useSearchParams()
  const featuredId = params.get("destacado")
  const featured = products.find(p => p.id === featuredId)
  const displayProducts = featured ? [featured] : products

  return (
    <section style={{ padding: 20 }}>
      {featured ? <div className="productDetailNav"><Link to="/productos">← Ver todos los productos</Link></div> : <h2 className="sectionTitle">Nuestros productos</h2>}

      <p style={{maxWidth:1180,margin:"0 auto 18px",textAlign:"center",fontSize:14,color:"#6d5057"}}>Todos los precios incluyen los impuestos aplicables. Los gastos de envío se calculan por separado.</p>
      {products.length === 0 && <p style={{textAlign:"center"}}>Estamos preparando el catálogo. Puedes consultarnos por WhatsApp.</p>}
      <div style={featured ? { maxWidth: 1050, margin: "0 auto" } : grid}>
        {displayProducts.map((p) => (
          <ProductCard
            key={p.id}
            product={p}
            detail={!!featured}
            currentQty={items.find(item => item.id === p.id)?.qty || 0}
            onAdd={() => addToCart(p)}
          />
        ))}
      </div>

      {/* Información de Envíos / Pagos / Facturación */}
      <div style={{ maxWidth: 1180, margin: "40px auto 0" }}>
        <InfoCompra />
      </div>
    </section>
  )
}

const grid = {
  maxWidth: 1180,
  margin: "0 auto",
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 270px), 1fr))",
  gap: 24,
}
