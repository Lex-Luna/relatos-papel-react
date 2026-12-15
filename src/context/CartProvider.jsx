import { useEffect, useState } from 'react'
import { CartContext } from './CartContext'

// 1) El contexto se crea en CartContext.js (archivo aparte: así este .jsx solo
//    exporta componentes y el recargado en caliente de Vite funciona bien).

const STORAGE_KEY = 'relatos-papel-cart'

// Lee el carrito guardado en el navegador (si recargas la página, no se pierde).
function loadCart() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? []
  } catch {
    return []
  }
}

// 2) El Provider: guarda el estado del carrito y las funciones para modificarlo,
//    y los "reparte" a todos sus hijos a través de value.
export function CartProvider({ children }) {
  // Cada elemento: { book, quantity }.
  // Pasamos una FUNCIÓN a useState (inicialización perezosa): solo lee localStorage
  // la primera vez, no en cada render.
  const [items, setItems] = useState(loadCart)

  // Cada vez que cambie el carrito, lo guardamos en localStorage.
  // [items] = "ejecuta este efecto cuando items cambie".
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  // Añade un libro. Si ya estaba, suma 1 a su cantidad.
  // Usamos la forma setItems(prev => ...) porque el nuevo estado depende del anterior.
  // Nunca modificamos "prev" directamente: creamos un array nuevo (inmutabilidad),
  // así React detecta el cambio y vuelve a pintar.
  const addToCart = (book) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.book.id === book.id)
      if (existing) {
        return prev.map((item) =>
          item.book.id === book.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      }
      return [...prev, { book, quantity: 1 }]
    })
  }

  // Quita UNA unidad; si llega a 0, el libro desaparece del carrito.
  const removeFromCart = (bookId) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.book.id === bookId ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    )
  }

  const clearCart = () => setItems([])

  // Valores DERIVADOS: se calculan a partir de items, no se guardan en otro estado.
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)
  const totalPrice = items.reduce((sum, item) => sum + item.book.price * item.quantity, 0)

  const value = { items, addToCart, removeFromCart, clearCart, totalItems, totalPrice }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
