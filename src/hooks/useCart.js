import { useContext } from 'react'
import { CartContext } from '../context/CartContext'

// CUSTOM HOOK: una función que empieza por "use" y usa otros hooks dentro.
// Encapsula el acceso al carrito para que los componentes solo hagan:
//     const { items, addToCart } = useCart()
// en vez de importar CartContext y llamar a useContext en cada sitio.
//
// Además, protege de un error típico: usar el carrito fuera del CartProvider.
// En ese caso useContext devolvería null y fallaría más tarde con un error confuso;
// así fallamos ANTES y con un mensaje que dice exactamente qué pasa.
export default function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart debe usarse dentro de <CartProvider>')
  }
  return context
}
