import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./components/Home";
import ProductDetails from "./components/ProductDetails";
import Cart from "./components/Cart";
import CartProvider from "./context/CartContext";
import Footer from "./components/Footer";
import WishlistNotification from "./components/WishlistNotification";
import { WishlistProvider } from "./context/WishlistContext";
import Wishlist from "./components/Wishlist";

function App() {
  return (
    <CartProvider>
      <WishlistProvider>

        <Navbar />
        <WishlistNotification />

        <Routes>

          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/product/:id"
            element={<ProductDetails />}
          />

          <Route
            path="/cart"
            element={<Cart />}
          />


          <Route
            path="/wishlist"
            element={<Wishlist />}
          />
        </Routes>


        <Footer />
      </WishlistProvider>
    </CartProvider>
  );
}

export default App;