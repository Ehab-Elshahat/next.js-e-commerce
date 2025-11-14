/** @format */
"use client";

import { motion } from "framer-motion";
import { useCartStore } from "@/store/cartStore";
import { Heart, ShoppingCart } from "lucide-react";
import Link from "next/link";

export default function ProductCard({ product }) {
  const {
    cart,
    addToCart,
    removeFromCart,
    favorite,
    addToFavorite,
    removeFromFavorite,
  } = useCartStore();

  // Check If Item In Cart
  const isInCart = cart.some((item) => item.id === product.id);

  // Check If Item In Favorite
   const isInFavorite = favorite.some((item) => item.id === product.id);
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.97 }}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="relative bg-white dark:bg-gray-900 rounded-xl shadow-md hover:shadow-lg overflow-hidden border border-gray-100 dark:border-gray-800 flex flex-col justify-around "
    >
      <button
        className=" cursor-pointer absolute top-2 right-2"
        onClick={() => {
          isInFavorite
            ? removeFromFavorite(product.id)
            : addToFavorite(product);
        }}
      >
        <Heart
          className={`${isInFavorite ? "text-red-600 fill-red-600" : ""}`}
        />
      </button>
      {/* Image */}
      <Link
        href={`/product/${product.id}`}
        className=" cursor-pointer w-full h-56 bg-gray-100 dark:bg-gray-800 flex items-center justify-center overflow-hidden"
      >
        <img
          src={product.image}
          alt={product.title}
          className="object-contain h-48 transition-transform duration-300 hover:scale-110"
        />
      </Link>

      {/* Details */}
      <div className="p-4">
        <h3 className="text-gray-900 dark:text-white font-semibold text-lg line-clamp-2">
          {product.title}
        </h3>
        <p className="text-gray-500 dark:text-gray-400 mt-1 text-sm line-clamp-2">
          {product.description}
        </p>

        <div className="flex items-center justify-between mt-3">
          <span className="text-blue-600 dark:text-blue-400 font-bold text-lg">
            ${product.price}
          </span>
          <button
            className={`cursor-pointer  text-white text-sm px-3 py-2 rounded-md transition-colors`}
            onClick={() => {
              isInCart ? removeFromCart(product.id) : addToCart(product);
            }}
          >
            {/* {isInCart ? "Remove From Cart" : <ShoppingCart />} */}
            <ShoppingCart
              className={`${
                isInCart
                  ? " text-blue-500 fill-blue-500 dark:text-blue-500 dark:fill-blue-500"
                  : "text-gray-950 fill-gay dark:text-white dark:fill-transparent"
              }`}
            />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
