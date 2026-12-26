
import { createContext, useState, useRef, useEffect } from 'react'

export const CartContext = createContext()

export function CartProvider({ children }) {
  const [cart, setCart] = useState([])
  const [toastMessage, setToastMessage] = useState('')

  const timerRef = useRef(null)

  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingProduct = prevCart.find(
        (item) => item.id === product.id
      )

      if (existingProduct) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }

      return [...prevCart, { ...product, quantity: 1 }]
    })

    // Show success popup
    setToastMessage(`${product.name} added to cart successfully!`)

    // Clear previous timer
    clearTimeout(timerRef.current)

    // Hide popup after 3 seconds
    timerRef.current = setTimeout(() => {
      setToastMessage('')
    }, 3000)
  }

  const removeFromCart = (id) => {
    setCart((prevCart) =>
      prevCart.filter((item) => item.id !== id)
    )
  }

  const increaseQuantity = (id) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    )
  }

  const decreaseQuantity = (id) => {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    )
  }

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity, 0
  )

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity, 0
  )

  useEffect(() => {
    return () => clearTimeout(timerRef.current)
  }, [])

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        totalItems,
        totalPrice,
        toastMessage
      }}
    >
      {children}
    </CartContext.Provider>
  )
}
