import React, { createContext, useEffect, useRef, useState } from "react";

export const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {

  const [wishlist, setWishlist] = useState([]);

  const [notification, setNotification] = useState("");
  const notificationTimer = useRef(null);

  useEffect(() => {
    return () => clearTimeout(notificationTimer.current);
  }, []);

  const showNotification = (message) => {
    setNotification(message);

    clearTimeout(notificationTimer.current);
    notificationTimer.current = setTimeout(() => {
      setNotification("");
    }, 2500);
  };


  // ADD / REMOVE WISHLIST
  const toggleWishlist = (product) => {

    setWishlist((currentWishlist) => {
      const alreadyExists = currentWishlist.some(
        (item) => item.id === product.id
      );

      if (alreadyExists) {
        showNotification("Removed from wishlist");
        return currentWishlist.filter((item) => item.id !== product.id);
      }

      showNotification("Added to wishlist");
      return [...currentWishlist, product];
    });
  };


  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        setWishlist,
        toggleWishlist,
        notification
      }}
    >

      {children}

    </WishlistContext.Provider>
  );
};