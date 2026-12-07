import { createContext, useContext, useReducer } from 'react'

const CartContext = createContext(null)

function cartReducer(cart, action) {
  switch (action.type) {
    case 'ADD': {
      const existing = cart.find((item) => item.id === action.product.id)
      if (existing) {
        return cart.map((item) => item.id === action.product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item)
      }
      return [...cart, { ...action.product, quantity: 1 }]
    }
    case 'REMOVE':
      return cart.filter((item) => item.id !== action.id)
    case 'CLEAR':
      return []
    default:
      throw new Error(`Неизвестное действие корзины: ${action.type}`)
  }
}

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, [])

  return (
    <CartContext.Provider value={{ cart, dispatch }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === null) throw new Error('useCart нужно использовать внутри CartProvider')
  return context
}
