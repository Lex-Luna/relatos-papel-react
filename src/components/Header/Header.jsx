import { Link, NavLink } from 'react-router-dom'

// Cabecera común a todas las vistas internas.
// NavLink añade la clase "active" al enlace de la ruta actual.
export default function Header() {
  return (
    <header>
      <Link to="/home"><strong>Relatos de Papel</strong></Link>
      <nav>
        <NavLink to="/home">Tienda</NavLink> |{' '}
        <NavLink to="/checkout">Checkout</NavLink> |{' '}
        <NavLink to="/profile">Perfil</NavLink> |{' '}
        <NavLink to="/login">Login</NavLink>
      </nav>
    </header>
  )
}
