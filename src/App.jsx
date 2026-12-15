import AppRouter from './router/AppRouter'
import { AuthProvider } from './context/AuthProvider'
import { CartProvider } from './context/CartProvider'

// Componente raíz. Los Providers envuelven al router: así TODAS las vistas
// (que están dentro del router) pueden usar useAuth() y useCart().
// El orden entre ellos da igual porque son independientes.
export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <AppRouter />
      </CartProvider>
    </AuthProvider>
  )
}
