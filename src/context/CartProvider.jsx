import { useCallback, useEffect, useMemo, useState } from "react"
import { CartContext } from "./CartContext.jsx"
import { findProduct } from "../data/catalogo.js"
import { lineTotal } from "../data/commerce.js"

const STORAGE_KEY = "rosart_cart_es_v1"

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]")
      if (!Array.isArray(saved)) return []
      const quantities = new Map()
      for (const item of saved) {
        const product = findProduct(item?.id)
        if (!product || !Number.isInteger(item.qty) || item.qty <= 0) continue
        quantities.set(product.id, Math.min(product.stock, (quantities.get(product.id) || 0) + item.qty))
      }
      return [...quantities].filter(([,qty]) => qty > 0).map(([id,qty]) => ({...findProduct(id),qty}))
    } catch { return [] }
  })

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(items.map(({id,qty}) => ({id,qty})))) } catch { /* sin almacenamiento */ }
  }, [items])

  const addToCart = useCallback(product => {
    const current = findProduct(product?.id)
    if (!current || current.stock < 1) return
    setItems(prev => prev.some(i => i.id === current.id)
      ? prev.map(i => i.id === current.id ? {...i, qty: Math.min(i.qty + 1, current.stock)} : i)
      : [...prev, {...current, qty: 1}])
  }, [])
  const incrementQty = useCallback(id => {
    setItems(prev => prev.map(i => i.id === id ? {...i,qty:Math.min(i.stock,i.qty+1)} : i))
  }, [])
  const decrementQty = useCallback(id => {
    setItems(prev => prev.map(i => i.id === id ? {...i,qty:i.qty-1} : i).filter(i => i.qty>0))
  }, [])
  const removeFromCart = useCallback(id => setItems(prev => prev.filter(i => i.id !== id)), [])
  const clearCart = useCallback(() => setItems([]), [])
  const total = useMemo(() => Math.round(items.reduce((sum,i) => sum + lineTotal(i.price,i.qty),0)*100)/100, [items])

  const value = useMemo(() => ({items,addToCart,incrementQty,decrementQty,removeFromCart,clearCart,total}),
    [items,addToCart,incrementQty,decrementQty,removeFromCart,clearCart,total])
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
