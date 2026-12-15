import { useNavigate } from 'react-router-dom'
import useCart from '../../hooks/useCart'
import CartItem from '../CartItem/CartItem'

// Carrito lateral. Se muestra en la vista principal y en la del libro (requisito).
// No recibe props: todo lo lee del contexto con nuestro custom hook useCart().
// Por eso da igual dónde lo coloquemos: siempre muestra el MISMO carrito.
export default function Cart() {
  const { items, removeFromCart, clearCart, totalItems, totalPrice } = useCart()
  const navigate = useNavigate()

  return (
    <aside className="cart" aria-label="Carrito">
      <h3 className="cart__title">🛒 Carrito ({totalItems})</h3>

      {items.length === 0 ? (
        <p className="cart__empty">Tu carrito está vacío.</p>
      ) : (
        <>
          <ul className="cart__list">
            {items.map((item) => (
              <CartItem key={item.book.id} item={item} onRemove={removeFromCart} />
            ))}
          </ul>
          <p className="cart__total">
            Total: <strong>{totalPrice.toFixed(2)} €</strong>
          </p>
          <div className="cart__actions">
            <button type="button" className="cart__clear" onClick={clearCart}>
              Vaciar
            </button>
            <button type="button" className="cart__checkout" onClick={() => navigate('/checkout')}>
              Ir al checkout
            </button>
          </div>
        </>
      )}
    </aside>
  )
}
