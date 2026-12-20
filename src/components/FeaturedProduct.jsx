import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import { Link } from "react-router-dom";
import products from "../data/FeaturedProduct";
import { Autoplay } from "swiper/modules";
import { useContext } from "react";
import { FaHeart, FaShoppingCart } from "react-icons/fa";
import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";

const FeaturedProduct = () => {
    const { setCart } = useContext(CartContext);
    const { wishlist, toggleWishlist } = useContext(WishlistContext);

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
        <section className="featured-products">

            {/* Heading */}

            <div className="featured-heading">
                <h2>Our Featured Products</h2>
                <p>Get the skin you want to feel</p>
            </div>


            {/* Products Swiper */}

            <Swiper
                className="products-swiper"
                modules={[Autoplay]}
                spaceBetween={15}

                slidesPerView={4}
                loop={true}
                autoplay={{
                    delay: 3000,
                    disableOnInteraction: false
                }}
                breakpoints={{
                    320: {
                        slidesPerView: 1,
                        spaceBetween: 15,
                    },

                    600: {
                        slidesPerView: 2,
                        spaceBetween: 15,
                    },

                    900: {
                        slidesPerView: 3,
                        spaceBetween: 15,
                    },

                    1200: {
                        slidesPerView: 4,
                        spaceBetween: 15,
                    },
                }}
            >


                {products.map((product) => (

                    <SwiperSlide key={product.id}>

                        <Link
                            to={`/product/${product.id}`}
                            className="product-link"
                        >

                            <div className="product-card">

                                <div className="product-image">

                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="normal-image"
                                    />

                                    <img
                                        src={product.hoverImage}
                                        alt={product.name}
                                        className="hover-image"
                                    />

                                    {product.sale && (
                                        <span className="sale-badge">
                                            Sale
                                        </span>
                                    )}

                                    <div className="product-actions">

                                        <button
                                            type="button"
                                            className={wishlist.some((item) => item.id === product.id) ? "wishlist-active" : ""}
                                            aria-label="Add to wishlist"
                                            onClick={(event) => {
                                                event.preventDefault();
                                                event.stopPropagation();
                                                toggleWishlist(product);
                                            }}
                                        >
                                            <FaHeart />
                                        </button>

                                        <button
                                            type="button"
                                            aria-label="Add to cart"
                                            onClick={(event) => {
                                                event.preventDefault();
                                                event.stopPropagation();
                                                addToCart(product);
                                            }}
                                        >
                                            <FaShoppingCart />
                                        </button>

                                    </div>

                                </div>


                                <div className="product-details">

                                    <p className="product-price">
                                        ${product.price.toFixed(2)}
                                    </p>

                                    <h3 className="product-name">
                                        {product.name}
                                    </h3>

                                </div>

                            </div>

                        </Link>

                    </SwiperSlide>

                ))}


            </Swiper>

        </section>
    );
};

export default FeaturedProduct;