import { useSearchParams } from "react-router-dom"
import { products } from "../data/catalogo.js"
import ProductCard from "../components/ProductCard"
import { useCart } from "../context/useCart.js"
import InfoCompra from "../components/InfoCompra.jsx"

export default function Products() {
  const { addToCart, items } = useCart()
  const [params] = useSearchParams()
  const featuredId = params.get("destacado")
  const featured = products.find(p => p.id === featuredId)
  const displayProducts = featured ? [featured, ...products.filter(p => p.id !== featuredId)] : products

  return (
    <section style={{ padding: 20 }}>
      <h2 className="sectionTitle">Nuestros productos</h2>

      {products.length === 0 && <p style={{textAlign:"center"}}>Estamos preparando el catálogo. Puedes consultarnos por WhatsApp.</p>}
      <div style={grid}>
        {displayProducts.map((p) => (
          <ProductCard
            key={p.id}
            product={p}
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
