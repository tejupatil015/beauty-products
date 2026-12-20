import React, { useState, useContext } from "react";
import { useParams } from "react-router-dom";
import products from "../data/FeaturedProduct";
import { CartContext } from "../context/CartContext";

const ProductDetails = () => {

  // Cart Context
  const { cart, setCart } = useContext(CartContext);

  // URL मधून id घेणे
  const { id } = useParams();

  // त्या id चा product शोधणे
  const product = products.find(
    (item) => item.id === Number(id)
  );

  // Main image
  const [selectedImage, setSelectedImage] = useState(
    product?.image
  );

  // Quantity
  const [quantity, setQuantity] = useState(1);

  // Notification
  const [notification, setNotification] = useState("");


  // Product सापडला नाही तर
  if (!product) {
    return <h2>Product not found</h2>;
  }


  // Add to Cart Function
  const handleAddToCart = () => {

    // Product आधीच cart मध्ये आहे का?
    const existingProduct = cart.find(
      (item) => item.id === product.id
    );


    // Product आधीच cart मध्ये असेल
    if (existingProduct) {

      const updatedCart = cart.map((item) =>
        item.id === product.id
          ? {
              ...item,
              quantity: item.quantity + quantity
            }
          : item
      );

      setCart(updatedCart);

    }


    // Product नवीन असेल
    else {

      setCart([
        ...cart,
        {
          ...product,
          quantity: quantity
        }
      ]);

    }


    // Notification show
    setNotification(
      `${product.name} added to cart`
    );


    // 2.5 seconds नंतर notification remove
    setTimeout(() => {
      setNotification("");
    }, 2500);

  };


  return (
    <section className="product-details-page">


      {/* ================= LEFT SIDE ================= */}

      <div className="product-gallery">


        {/* Thumbnails */}

        <div className="product-thumbnails">

          {/* First Image */}

          <img
            src={product.image}
            alt={product.name}
            onClick={() =>
              setSelectedImage(product.image)
            }
          />


          {/* Hover Image */}

          <img
            src={product.hoverImage}
            alt={product.name}
            onClick={() =>
              setSelectedImage(product.hoverImage)
            }
          />

        </div>


        {/* Main Image */}

        <div className="main-product-image">

          <img
            src={selectedImage}
            alt={product.name}
          />

        </div>

      </div>



      {/* ================= RIGHT SIDE ================= */}

      <div className="product-information">


        {/* Price */}

        <p className="detail-price">
          ${product.price.toFixed(2)}
        </p>


        {/* Product Name */}

        <h1>
          {product.name}
        </h1>



        {/* ================= COLOR ================= */}

        <div className="color-section">

          <p>
            Color: Black
          </p>

          <div className="colors">

            <span className="color black"></span>

            <span className="color brown"></span>

            <span className="color blue"></span>

          </div>

        </div>



        {/* ================= QUANTITY ================= */}

        <p className="quantity-title">
          Quantity
        </p>


        <div className="purchase-row">


          <div className="quantity">


            {/* Minus */}

            <button
              onClick={() =>
                setQuantity(
                  quantity > 1
                    ? quantity - 1
                    : 1
                )
              }
            >
              −
            </button>


            {/* Current Quantity */}

            <span>
              {quantity}
            </span>


            {/* Plus */}

            <button
              onClick={() =>
                setQuantity(quantity + 1)
              }
            >
              +
            </button>


          </div>



          {/* ================= ADD TO CART ================= */}

          <button
            className="add-cart"
            onClick={handleAddToCart}
          >
            Add to cart
          </button>


        </div>



        {/* ================= BUY NOW ================= */}

        <button className="buy-now">
          Buy it now
        </button>



        {/* ================= PRODUCT META ================= */}

        <div className="product-meta">


          <p>
            <strong>
              Vendor:
            </strong>{" "}
            Vendor 4
          </p>


          <p>
            <strong>
              Collections:
            </strong>{" "}
            Beauty & Cosmetics,
            Bestseller,
            Featured,
            New Arrival,
            Skincare,
            under $40
          </p>


          <p>
            <strong>
              SKU:
            </strong>{" "}
            {product.id}
          </p>


        </div>
      </div>



      {/* ================= NOTIFICATION ================= */}

      {notification && (

        <div className="cart-notification">

          ✓ {notification}

        </div>

      )}


    </section>
  );
};

export default ProductDetails;