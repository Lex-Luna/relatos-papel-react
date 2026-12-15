import AppRouter from './router/AppRouter'
import { CartProvider } from './context/CartProvider'

// Componente raíz. El CartProvider envuelve al router: así TODAS las vistas
// (que están dentro del router) pueden leer y modificar el carrito con useCart().
// En el Paso 6 añadiremos aquí también el contexto de sesión (AuthProvider).
export default function App() {
  return (
    <CartProvider>
      <AppRouter />
    </CartProvider>
  )
}
