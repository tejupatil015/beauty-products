import React from "react";
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaPinterestP,
  FaYoutube,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* BRAND */}

        <div className="footer-column footer-brand">

          <h2>BLUSHIFY</h2>

          <p>
            Clean beauty essentials made
            for everyone.
          </p>

          <div className="footer-social">

            <a href="#" aria-label="Facebook">
              <FaFacebookF />
            </a>

            <a href="#" aria-label="Instagram">
              <FaInstagram />
            </a>

            <a href="#" aria-label="Pinterest">
              <FaPinterestP />
            </a>

            <a href="#" aria-label="Youtube">
              <FaYoutube />
            </a>

          </div>

        </div>


        {/* QUICK LINKS */}

        <div className="footer-column">

          <h3>Quick Links</h3>

          <Link to="/">Home</Link>

          <Link to="/about">About</Link>

          <Link to="/shop">Shop</Link>

          <Link to="/store">Store</Link>

          <Link to="/blog">Blog</Link>

          <Link to="/contact">Contact</Link>

        </div>


        {/* CUSTOMER CARE */}

        <div className="footer-column">

          <h3>Customer Care</h3>

          <Link to="/cart">Cart</Link>

          <Link to="/wishlist">Wishlist</Link>

          <a href="#">Shipping & Returns</a>

          <a href="#">Privacy Policy</a>

          <a href="#">Terms & Conditions</a>

        </div>


        {/* NEWSLETTER */}

        <div className="footer-column newsletter">

          <h3>Stay in the Glow</h3>

          <p>
            Subscribe to receive beauty tips,
            new arrivals and exclusive offers.
          </p>

          <div className="newsletter-form">

            <input
              type="email"
              placeholder="Your email address"
            />

            <button>
              Subscribe
            </button>

          </div>

        </div>

      </div>


      {/* BOTTOM */}

      <div className="footer-bottom">

        <p>
          Made with love for beauty.
        </p>

      </div>

    </footer>
  );
};

export default Footer;