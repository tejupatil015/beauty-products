import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";
import { Link } from "react-router-dom";
import { FaHeart } from "react-icons/fa";

const Navbar = () => {

  const { cart } = useContext(CartContext);

  const { wishlist } = useContext(WishlistContext);


  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );


  const wishlistCount = wishlist.length;


  return (

    <nav className="navbar">


      {/* LEFT MENU */}

      <div className="nav-left">

        <Link to="/">
          HOME
        </Link>

        <a href="#">
          ABOUT
        </a>

        <a href="#">
          SHOP
        </a>

        <a href="#">
          STORE
        </a>

        <a href="#">
          BLOG
        </a>

        <a href="#">
          CONTACT
        </a>

      </div>


      {/* LOGO */}

      <div className="logo">
        Beauty.fly
      </div>


      {/* RIGHT ICONS */}

      <div className="nav-right">

        <span className="icon">
          ⌕
        </span>

        <span className="icon">
          ♙
        </span>


        {/* WISHLIST */}

        <span className="icon badge">

          <Link to="/wishlist">

            <FaHeart />

          </Link>

          {wishlistCount > 0 && (

            <small>
              {wishlistCount}
            </small>

          )}

        </span>


        {/* CART */}

        <Link
          to="/cart"
          className="cart-icon"
        >

          🛒

          {cartCount > 0 && (

            <span className="cart-count">

              {cartCount}

            </span>

          )}

        </Link>

      </div>

    </nav>

  );
};

export default Navbar;