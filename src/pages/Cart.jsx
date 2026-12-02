import React from "react";
import "./Cart.css";

function Cart({ cart, removeFromCart, updateQuantity }) {

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (

    <div className="cart-page">

      <h1>Shopping Cart</h1>

      {cart.length === 0 ? (

        <h2 className="empty-cart">
          Your Cart Is Empty! 🛒
        </h2>

      ) : (

        <>

          <div className="cart-items">

            {cart.map((item) => (

              <div className="cart-item" key={item.id}>

                <img src={item.image} alt={item.name} />

                <div className="cart-info">

                  <h3>{item.name}</h3>

                  <p>Price: ₹{item.price}</p>

                  <div className="quantity">

                    <button
                      onClick={() => updateQuantity(item.id, -1)}
                    >
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() => updateQuantity(item.id, 1)}
                    >
                      +
                    </button>

                  </div>

                  <button
                    className="remove-btn"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>

                </div>

                <h3>
                  ₹{item.price * item.quantity}
                </h3>

              </div>

            ))}

          </div>

          <div className="cart-total">

            <h2>Total: ₹{totalPrice}</h2>

            <button>Proceed to Checkout</button>

          </div>

        </>

      )}

    </div>

  );

}

export default Cart;