import BookCard from '../BookCard/BookCard'

// Recibe una lista de libros y pinta una BookCard por cada uno.
// .map() convierte el array de datos en un array de componentes;
// "key" le dice a React qué tarjeta es cuál cuando la lista cambia (al buscar).
export default function BookList({ books }) {
  if (books.length === 0) {
    return <p className="book-list__empty">No hay libros que coincidan con tu búsqueda.</p>
  }

  return (
    <div className="book-list">
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  )
}
