
import { useContext } from 'react'

import { CartContext } from '../context/CartContext'

import './Cart.css'

function Cart() {

  const {
    cart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    totalPrice
  } = useContext(CartContext)

  return (
    <div className="cart-page">

      <div className="container py-5">

        <h1 className="text-center mb-4">
          My Shopping Cart 🛒
        </h1>

        {cart.length === 0 ? (

          <div className="empty-cart text-center">
            <h3>Your cart is empty!</h3>
            <p>Add some healthy foods to your cart.</p>
          </div>

        ) : (

          <>
            {cart.map((item) => (

              <div className="card mb-3 p-3" key={item.id}>

                <div className="row align-items-center">

                  <div className="col-md-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="cart-image"
                    />
                  </div>

                  <div className="col-md-3">
                    <h5>{item.name}</h5>
                    <p>Price: ₹{item.price}</p>
                    <p>Subtotal: ₹{item.price * item.quantity}</p>
                  </div>

                  <div className="col-md-3">

                    <button
                      className="btn btn-outline-success"
                      onClick={() => decreaseQuantity(item.id)}
                    >
                      -
                    </button>

                    <span className="mx-3">
                      {item.quantity}
                    </span>

                    <button
                      className="btn btn-outline-success"
                      onClick={() => increaseQuantity(item.id)}
                    >
                      +
                    </button>

                  </div>

                  <div className="col-md-3">
                    <button
                      className="btn btn-danger"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Remove
                    </button>
                  </div>

                </div>

              </div>

            ))}

            <div className="text-end mt-4">

              <h3>Total: ₹{totalPrice}</h3>

              <button className="btn btn-success mt-2">
                Proceed to Checkout
              </button>

            </div>

          </>

        )}

      </div>

    </div>
  )
}

export default Cart
