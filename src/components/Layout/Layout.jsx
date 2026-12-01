import { Outlet } from 'react-router-dom'
import Header from '../Header/Header'

// Plantilla de las vistas internas: Header arriba y, debajo, la vista activa.
// <Outlet /> es el "hueco" donde React Router pinta la ruta hija que toque.
export default function Layout() {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
    </>
  )
}
