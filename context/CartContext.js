import { createContext, useContext, useState, useEffect } from 'react'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [items, setItems] = useState([])
  const [open, setOpen] = useState(false)

  useEffect(() => {
    try {
      const saved = localStorage.getItem('king-cart')
      if (saved) setItems(JSON.parse(saved))
    } catch {}
  }, [])

  useEffect(() => {
    localStorage.setItem('king-cart', JSON.stringify(items))
  }, [items])

  function addItem(item) {
    setItems(prev => [...prev, { ...item, cartId: Date.now() + Math.random() }])
    setOpen(true)
  }

  function removeItem(cartId) {
    setItems(prev => prev.filter(i => i.cartId !== cartId))
  }

  function updateCantidad(cartId, cantidad) {
    if (cantidad < 1) return
    setItems(prev => prev.map(i => i.cartId === cartId ? { ...i, cantidad } : i))
  }

  function clearCart() {
    setItems([])
  }

  const count = items.reduce((acc, i) => acc + i.cantidad, 0)
  const total = items.reduce((acc, i) => acc + i.precioUnitario * i.cantidad, 0)

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, updateCantidad, clearCart, count, total, open, setOpen }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  return useContext(CartContext)
}
