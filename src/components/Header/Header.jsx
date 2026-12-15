import { Link, NavLink } from 'react-router-dom'
import useCart from '../../hooks/useCart'

// Cabecera común a todas las vistas internas.
// NavLink añade la clase "active" al enlace de la ruta actual.
export default function Header() {
  // El Header y BookPage son componentes distintos, pero los dos leen
  // el MISMO carrito gracias al contexto: al añadir en BookPage, aquí cambia el número.
  const { totalItems } = useCart()

  return (
    <header>
      <Link to="/home"><strong>Relatos de Papel</strong></Link>
      <nav>
        <NavLink to="/home">Tienda</NavLink> |{' '}
        <NavLink to="/checkout">Checkout</NavLink> |{' '}
        <NavLink to="/profile">Perfil</NavLink> |{' '}
        <NavLink to="/login">Login</NavLink>
      </nav>
      <span className="header__cart" aria-label={`${totalItems} libros en el carrito`}>
        🛒 {totalItems}
      </span>
    </header>
  )
}
