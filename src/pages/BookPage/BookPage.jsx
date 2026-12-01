import { useParams } from 'react-router-dom'

// Vista de un libro concreto. El :id de la URL llega con useParams().
// Es la ÚNICA vista desde la que se podrá añadir al carrito.
export default function BookPage() {
  const { id } = useParams()
  return (
    <section>
      <h2>Libro {id}</h2>
      <p>Detalle del libro + botón "Añadir al carrito"</p>
    </section>
  )
}
