import React, { useContext } from "react";
import { Link } from "react-router-dom";

import {
  FaEye,
  FaHeart,
  FaShoppingCart,
} from "react-icons/fa";

import products from "../data/FeaturedProduct";
import BannerFemale from './../assets/banner-female.png'
import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";


const CustomerFavorites = () => {

  // ==============================
  // CART CONTEXT
  // ==============================

  const { setCart } = useContext(CartContext);


  // ==============================
  // WISHLIST CONTEXT
  // ==============================

  const {
    wishlist,
    toggleWishlist
  } = useContext(WishlistContext);


  // ==============================
  // ADD TO CART
  // ==============================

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

    <section className="favorites-section">


      {/* =================================
          HEADING
      ================================= */}

      <div className="favorites-heading">

        <h2>
          Customer favorite beauty essentials
        </h2>

        <p>
          Made using clean, non-toxic ingredients,
          our products are designed for everyone.
        </p>

      </div>


      {/* =================================
          MAIN CONTAINER
      ================================= */}

      <div className="favorites-container">


        {/* =================================
            LEFT BIG IMAGE
        ================================= */}

        <div className="favorites-feature">

          <img
            src={BannerFemale}
            alt="Beauty"
          />

        </div>


        {/* =================================
            PRODUCTS
        ================================= */}

        <div className="favorites-products">

          {products.slice(1, 7).map((product) => (

            <div
              className="favorite-product"
              key={product.id}
            >


              {/* =================================
                  PRODUCT IMAGE
              ================================= */}

              <div className="favorite-image">


                {/* SALE */}

                {product.sale && (

                  <span className="sale-badge">
                    Sale
                  </span>

                )}


                <img
                  src={product.image}
                  alt={product.name}
                />


                {/* =================================
                    ACTION ICONS
                ================================= */}

                <div className="product-actions">


                  {/* VIEW PRODUCT */}

                  <Link
                    to={`/product/${product.id}`}
                    className="action-icon"
                    title="View Product"
                  >

                    <FaEye />

                  </Link>


                  {/* =================================
                      WISHLIST
                  ================================= */}

                  <button
                    className={`action-icon ${
                      wishlist.some(
                        (item) =>
                          item.id === product.id
                      )
                        ? "wishlist-active"
                        : ""
                    }`}
                    title={
                      wishlist.some(
                        (item) =>
                          item.id === product.id
                      )
                        ? "Remove from Wishlist"
                        : "Add to Wishlist"
                    }
                    onClick={() =>
                      toggleWishlist(product)
                    }
                  >

                    <FaHeart />

                  </button>


                  {/* =================================
                      CART
                  ================================= */}

                  <button
                    className="action-icon"
                    title="Add to Cart"
                    onClick={() =>
                      addToCart(product)
                    }
                  >

                    <FaShoppingCart />

                  </button>


                </div>

              </div>


              {/* =================================
                  PRODUCT INFORMATION
              ================================= */}

              <div className="favorite-info">


                <p className="favorite-price">
                  ${Number(product.price).toFixed(2)}
                </p>


                <h3>
                  {product.name}
                </h3>


              </div>


            </div>

          ))}

        </div>

      </div>

    </section>

  );

};


export default CustomerFavorites;