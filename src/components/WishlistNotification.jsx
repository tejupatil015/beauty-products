import React, { useContext } from "react";
import { FaHeart } from "react-icons/fa";
import { WishlistContext } from "../context/WishlistContext";

const WishlistNotification = () => {

  const {
    notification
  } = useContext(WishlistContext);


  if (!notification) {
    return null;
  }


  return (
    <div className="wishlist-notification">

      <FaHeart />

      <span>
        {notification}
      </span>

    </div>
  );
};

export default WishlistNotification;