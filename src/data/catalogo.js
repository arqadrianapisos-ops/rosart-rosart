// El panel de administración guarda una ficha JSON por producto.
const fichas = import.meta.glob("./catalogo/*.json", { eager: true, import: "default" })

const photoPath = value => typeof value === "string" && value.startsWith("/img/catalogo/") && !value.includes("..")
const validPrice = value => typeof value === "number" && Number.isFinite(value) && value > 0
const cents = value => Math.round(value * 100) / 100

export const products = Object.entries(fichas).flatMap(([path, p]) => {
  if (!p || p.active !== true || typeof p.name !== "string" || !p.name.trim() || !validPrice(p.price) || !photoPath(p.image)) return []
  const regularPrice = cents(p.price)
  if (regularPrice <= 0) return []
  const sale = validPrice(p.salePrice) && cents(p.salePrice) > 0 && cents(p.salePrice) < regularPrice
  const gallery = Array.isArray(p.gallery) ? p.gallery.map(g => typeof g === "string" ? g : g?.photo).filter(photoPath) : []
  return [{
    id: path.split("/").pop().replace(/\.json$/, ""),
    name: p.name.trim(),
    category: p.category || "Otros",
    description: p.description || "",
    dimensions: p.dimensions || "",
    price: sale ? cents(p.salePrice) : regularPrice,
    regularPrice,
    featured: p.featured === true,
    featuredTitle: typeof p.featuredTitle === "string" ? p.featuredTitle.trim() : "",
    image: p.image,
    photos: [...new Set([p.image, ...gallery])],
    stock: Number.isInteger(p.stock) && p.stock >= 0 ? p.stock : 0,
    madeToOrder: p.madeToOrder === true,
    leadHours: Number.isInteger(p.leadHours) && p.leadHours >= 0 ? p.leadHours : null,
  }]
}).sort((a,b) => a.name.localeCompare(b.name, "es"))

export const findProduct = id => products.find(p => p.id === id)
