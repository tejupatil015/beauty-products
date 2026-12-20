import React, { useContext } from "react";
import { Link } from "react-router-dom";
import {
  FaHeart,
  FaTrash,
  FaShoppingCart
} from "react-icons/fa";

import { WishlistContext } from "../context/WishlistContext";
import { CartContext } from "../context/CartContext";

const Wishlist = () => {

  const {
    wishlist,
    toggleWishlist
  } = useContext(WishlistContext);


  const { setCart } = useContext(CartContext);


  const addToCart = (product) => {
    setCart((currentCart) => {
      const existingProduct = currentCart.find((item) => item.id === product.id);

      if (existingProduct) {
        return currentCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...currentCart, { ...product, quantity: 1 }];
    });
  };


  return (

    <section className="wishlist-page">

      <div className="wishlist-heading">

        <h1>
          <FaHeart />
          Your Wishlist
        </h1>

        <p>
          Your favorite beauty essentials
        </p>

      </div>


      {wishlist.length === 0 ? (

        <div className="empty-wishlist">

          <FaHeart />

          <h2>
            Your wishlist is empty
          </h2>

          <p>
            Add products you love to your wishlist.
          </p>

        </div>

      ) : (

        <div className="wishlist-grid">

          {wishlist.map((product) => (

            <div
              className="wishlist-card"
              key={product.id}
            >

              <div className="wishlist-image">

                <Link to={`/product/${product.id}`}>
                  <img
                    src={product.image}
                    alt={product.name}
                  />
                </Link>


                <button
                  className="remove-wishlist"
                  onClick={() =>
                    toggleWishlist(product)
                  }
                >
                  <FaTrash />
                </button>

              </div>


              <div className="wishlist-info">

                <p className="wishlist-price">
                  ${Number(product.price).toFixed(2)}
                </p>

                <Link
                  to={`/product/${product.id}`}
                  className="wishlist-product-link"
                >
                  <h3>{product.name}</h3>
                </Link>


                <button
                  className="wishlist-cart-btn"
                  onClick={() =>
                    addToCart(product)
                  }
                >

                  <FaShoppingCart />

                  Add to Cart

                </button>

              </div>

            </div>

          ))}

        </div>

      )}

    </section>

  );
};

export default Wishlist;