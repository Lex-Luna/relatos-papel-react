// Una línea del carrito: título, cantidad, subtotal y botón para quitar una unidad.
// No tiene botón "+": el enunciado exige que añadir al carrito se haga SOLO
// desde la vista del libro.
export default function CartItem({ item, onRemove }) {
  const { book, quantity } = item

  return (
    <li className="cart-item">
      <div className="cart-item__info">
        <span className="cart-item__title">{book.title}</span>
        <span className="cart-item__qty">
          {quantity} × {book.price.toFixed(2)} €
        </span>
      </div>
      <span className="cart-item__subtotal">{(book.price * quantity).toFixed(2)} €</span>
      <button
        type="button"
        className="cart-item__remove"
        onClick={() => onRemove(book.id)}
        aria-label={`Quitar una unidad de ${book.title}`}
      >
        −
      </button>
    </li>
  )
}
