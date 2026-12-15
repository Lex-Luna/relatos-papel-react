import { Link, useNavigate, useParams } from 'react-router-dom'
import BookCover from '../../components/BookCover/BookCover'
import Cart from '../../components/Cart/Cart'
import useCart from '../../hooks/useCart'
import books from '../../data/books'

// Vista de un libro concreto. Es la ÚNICA vista desde la que se puede añadir al carrito.
export default function BookPage() {
  // useParams: lee la parte variable de la URL. En /book/3 → { id: '3' }.
  const { id } = useParams()
  // useNavigate: devuelve una función para cambiar de ruta desde código.
  const navigate = useNavigate()
  // Nuestro custom hook: acceso al carrito compartido.
  const { items, addToCart } = useCart()

  const book = books.find((b) => b.id === id)

  // Si alguien escribe a mano /book/999, el libro no existe.
  if (!book) {
    return (
      <section className="book-page">
        <h2>Libro no encontrado</h2>
        <p>No tenemos ningún libro con el identificador «{id}».</p>
        <Link to="/home">← Volver al catálogo</Link>
      </section>
    )
  }

  // ¿Cuántas unidades de ESTE libro hay ya en el carrito? (para dar feedback)
  const inCart = items.find((item) => item.book.id === book.id)?.quantity ?? 0

  return (
    <div className="with-cart">
      <section className="book-page">
        {/* navigate(-1) = "atrás" del navegador, conserva la búsqueda que hubiera */}
        <button type="button" className="book-page__back" onClick={() => navigate(-1)}>
          ← Volver
        </button>

        <div className="book-page__content">
          <BookCover book={book} size="large" />

          <div className="book-page__info">
            <h2>{book.title}</h2>
            <p className="book-page__author">{book.author}</p>
            <ul className="book-page__meta">
              <li>Año: {book.year}</li>
              <li>Género: {book.genre}</li>
              <li>Páginas: {book.pages}</li>
            </ul>
            <p className="book-page__synopsis">{book.synopsis}</p>
            <p className="book-page__price">{book.price.toFixed(2)} €</p>

            <button type="button" className="book-page__add" onClick={() => addToCart(book)}>
              Añadir al carrito
            </button>
            {inCart > 0 && <p className="book-page__in-cart">Tienes {inCart} en el carrito.</p>}
          </div>
        </div>
      </section>
      <Cart />
    </div>
  )
}
