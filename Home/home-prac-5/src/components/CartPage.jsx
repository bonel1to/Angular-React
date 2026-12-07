import { useCart } from '../context/CartContext.jsx'

const products = [
  { id: 1, title: 'Книга', price: 500 },
  { id: 2, title: 'Блокнот', price: 250 },
  { id: 3, title: 'Ручка', price: 100 },
]

function CartPage() {
  const { cart, dispatch } = useCart()
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <main className="page-content">
      <section className="small-demo">
        <h1>Корзина с useReducer</h1>
        <div className="product-list">
          {products.map((product) => (
            <div className="product-row" key={product.id}>
              <span>{product.title} — {product.price} ₽</span>
              <button className="plain-button" onClick={() => dispatch({ type: 'ADD', product })}>Добавить</button>
            </div>
          ))}
        </div>
        <h2>Покупки</h2>
        {cart.length === 0 ? <p>Корзина пуста.</p> : (
          <ul className="cart-list">
            {cart.map((item) => (
              <li key={item.id}>
                {item.title} × {item.quantity} = {item.price * item.quantity} ₽
                <button className="remove-link" onClick={() => dispatch({ type: 'REMOVE', id: item.id })}>Удалить</button>
              </li>
            ))}
          </ul>
        )}
        <p><strong>Итого: {total} ₽</strong></p>
        {cart.length > 0 && <button className="plain-button" onClick={() => dispatch({ type: 'CLEAR' })}>Очистить корзину</button>}
      </section>
    </main>
  )
}

export default CartPage
