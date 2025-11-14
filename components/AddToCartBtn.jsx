/** @format */

"use client";
import React from "react";
import { useCartStore } from "@/store/cartStore";
import { Heart } from "lucide-react";
function AddToCartBtn({ id, product }) {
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
    <div className="flex justify-between items-center">
      <button
        className={`cursor-pointer sm:w-2xs ${
          isInCart
            ? "bg-red-600 hover:bg-red-700"
            : "bg-blue-600 hover:bg-blue-700"
        } text-white text-sm px-3 py-2 rounded-md transition-colors`}
        onClick={() => {
          isInCart ? removeFromCart(product.id) : addToCart(product);
        }}
      >
        {isInCart ? "Remove From Cart" : "Add to Cart"}
      </button>
      <button
        className=" cursor-pointer  top-2 right-2"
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
    </div>
  );
}

export default AddToCartBtn;
