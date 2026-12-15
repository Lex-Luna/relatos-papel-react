// Portada "dibujada" con CSS: un rectángulo del color del libro con título y autor.
// Componente puramente visual (solo recibe props, no tiene estado).
// Se reutiliza en la tarjeta del listado y en la vista de detalle (size="large").
export default function BookCover({ book, size = 'small' }) {
  return (
    <div
      className={`book-cover book-cover--${size}`}
      style={{ backgroundColor: book.color }}
      aria-hidden="true"
    >
      <span className="book-cover__title">{book.title}</span>
      <span className="book-cover__author">{book.author}</span>
    </div>
  )
}
