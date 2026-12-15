import { Link } from 'react-router-dom'
import BookCover from '../BookCover/BookCover'

// Tarjeta de un libro en el listado. Toda la tarjeta es un enlace a /book/:id.
// OJO: aquí NO hay botón "Añadir al carrito": el enunciado obliga a hacerlo
// solo desde la vista del libro.
export default function BookCard({ book }) {
  return (
    <Link to={`/book/${book.id}`} className="book-card">
      <BookCover book={book} />
      <div className="book-card__info">
        <h3 className="book-card__title">{book.title}</h3>
        <p className="book-card__author">{book.author}</p>
        <p className="book-card__price">{book.price.toFixed(2)} €</p>
      </div>
    </Link>
  )
}
