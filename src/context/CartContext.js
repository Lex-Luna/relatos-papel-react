import { createContext } from 'react'

// El contexto del carrito: una "caja" compartida a la que cualquier componente
// que esté DENTRO de <CartProvider> puede acceder (con nuestro hook useCart).
// Vale null por defecto: si alguien lo usa fuera del Provider, useCart lo detecta.
export const CartContext = createContext(null)