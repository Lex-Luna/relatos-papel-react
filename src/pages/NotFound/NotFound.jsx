import { Link } from 'react-router-dom'

// 404 — cualquier URL que no coincida con ninguna ruta.
export default function NotFound() {
  return (
    <main>
      <h2>404 — Página no encontrada</h2>
      <Link to="/home">Volver a la tienda</Link>
    </main>
  )
}
