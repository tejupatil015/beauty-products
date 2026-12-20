import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Cart = () => {
  const { cart, setCart } = useContext(CartContext);

  // Total price
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // Increase quantity
  const increaseQuantity = (id) => {
    const updatedCart = cart.map((item) =>
      item.id === id
        ? {
            ...item,
            quantity: item.quantity + 1,
          }
        : item
    );

    setCart(updatedCart);
  };

  // Decrease quantity
  const decreaseQuantity = (id) => {
    const updatedCart = cart.map((item) =>
      item.id === id
        ? {
            ...item,
            quantity: item.quantity > 1
              ? item.quantity - 1
              : 1,
          }
        : item
    );

    setCart(updatedCart);
  };

  // Remove product
  const removeProduct = (id) => {
    const updatedCart = cart.filter(
      (item) => item.id !== id
    );

    setCart(updatedCart);
  };

  // Empty cart
  if (cart.length === 0) {
    return (
      <section className="cart-page empty-cart">

        <h1>Your Cart</h1>

        <p>Your cart is currently empty.</p>

      </section>
    );
  }

  return (
    <section className="cart-page">

      <div className="cart-container">

        {/* LEFT SIDE */}

        <div className="cart-products">

          <h1>Your Cart</h1>

          {cart.map((item) => (

            <div
              className="cart-item"
              key={item.id}
            >

              {/* Product Image */}

              <div className="cart-item-image">

                <img
                  src={item.image}
                  alt={item.name}
                />

              </div>


              {/* Product Information */}

              <div className="cart-item-info">

                <h3>
                  {item.name}
                </h3>

                <p className="cart-price">
                  ${item.price.toFixed(2)}
                </p>


                {/* Quantity */}

                <div className="cart-quantity">

                  <button
                    onClick={() =>
                      decreaseQuantity(item.id)
                    }
                  >
                    −
                  </button>

                  <span>
                    {item.quantity}
                  </span>

                  <button
                    onClick={() =>
                      increaseQuantity(item.id)
                    }
                  >
                    +
                  </button>

                </div>


                {/* Remove */}

                <button
                  className="remove-cart-item"
                  onClick={() =>
                    removeProduct(item.id)
                  }
                >
                  Remove
                </button>

              </div>


              {/* Item Total */}

              <div className="cart-item-total">

                $
                {(item.price * item.quantity).toFixed(2)}

              </div>

            </div>

          ))}

        </div>


        {/* RIGHT SIDE */}

        <div className="cart-summary">

          <h2>
            Cart Summary
          </h2>

          <div className="summary-row">

            <span>
              Subtotal
            </span>

            <span>
              ${total.toFixed(2)}
            </span>

          </div>


          <div className="summary-row">

            <span>
              Shipping
            </span>

            <span>
              Free
            </span>

          </div>


          <hr />


          <div className="summary-total">

            <span>
              Total
            </span>

            <strong>
              ${total.toFixed(2)}
            </strong>

          </div>


          <button className="checkout-btn">
            Checkout
          </button>

        </div>

      </div>

    </section>
  );
};

export default Cart;