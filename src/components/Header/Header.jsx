import { startTransition } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import useCart from '../../hooks/useCart'
import useAuth from '../../hooks/useAuth'

// Cabecera común a todas las vistas internas.
// NavLink añade la clase "active" al enlace de la ruta actual.
export default function Header() {
  // El Header lee DOS contextos distintos con nuestros dos custom hooks.
  const { totalItems } = useCart()
  const { user, isAuthenticated, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    // React Router aplica los cambios de URL dentro de startTransition (prioridad baja),
    // pero logout() es una actualización normal (urgente). Si se hacen por separado,
    // React pinta primero "sin sesión" en /profile → ProtectedRoute manda a /login
    // antes de llegar a /home. Metiendo las dos en la MISMA transición, React las
    // aplica juntas en un único render y se llega a /home. (Ver docs/guion.md, error 5.)
    startTransition(() => {
      navigate('/home')
      logout()
    })
  }

  return (
    <header>
      <Link to="/home"><strong>Relatos de Papel</strong></Link>
      <nav>
        <NavLink to="/home">Tienda</NavLink> |{' '}
        <NavLink to="/checkout">Checkout</NavLink> |{' '}
        <NavLink to="/profile">Perfil</NavLink>
      </nav>
      <span className="header__cart" aria-label={`${totalItems} libros en el carrito`}>
        🛒 {totalItems}
      </span>
      {/* Renderizado condicional: según haya sesión o no, se muestra una cosa u otra */}
      {isAuthenticated ? (
        <span className="header__user">
          Hola, {user.name.split(' ')[0]}{' '}
          <button type="button" onClick={handleLogout}>Cerrar sesión</button>
        </span>
      ) : (
        <NavLink to="/login">Iniciar sesión</NavLink>
      )}
    </header>
  )
}
