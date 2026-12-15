import { useEffect, useState } from 'react'
import SearchBar from '../../components/SearchBar/SearchBar'
import BookList from '../../components/BookList/BookList'
import Cart from '../../components/Cart/Cart'
import booksData from '../../data/books'

// Vista principal: lista de libros + buscador por título.
export default function Home() {
  // Estado 1: el catálogo completo (empieza vacío, se "descarga" en el useEffect).
  const [books, setBooks] = useState([])
  // Estado 2: ¿estamos cargando?
  const [loading, setLoading] = useState(true)
  // Estado 3: lo que el usuario ha escrito en el buscador.
  const [query, setQuery] = useState('')

  // useEffect con [] = se ejecuta UNA vez, al montar la vista.
  // Simulamos una petición a un servidor con setTimeout (en un proyecto real sería fetch()).
  useEffect(() => {
    const timer = setTimeout(() => {
      setBooks(booksData)
      setLoading(false)
    }, 400)
    // Limpieza: si el usuario sale de la vista antes de que termine, cancelamos el timer.
    return () => clearTimeout(timer)
  }, [])

  // El filtrado NO se guarda en otro estado: se calcula en cada render a partir
  // de "books" y "query". Menos estado = menos cosas que se pueden desincronizar.
  const filtered = books.filter((book) =>
    book.title.toLowerCase().includes(query.trim().toLowerCase())
  )

  return (
    <div className="with-cart">
      <section className="home">
        <h2>Catálogo</h2>
        <SearchBar value={query} onChange={setQuery} />
        {loading ? <p>Cargando libros…</p> : <BookList books={filtered} />}
      </section>
      <Cart />
    </div>
  )
}
