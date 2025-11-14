/** @format */

"use client";
import React from "react";
import { useCartStore } from "@/store/cartStore";

import ProductCard from "@/components/ProductCard";
import { Heart } from "lucide-react";
import GoToHomeBtn from "@/components/GoToHomeBtn";
function WishList() {
  const { favorite, clearFavorite } =
    useCartStore();

  if (favorite.length === 0) {
    return (
      <div className="p-10 text-center">
        <h2 className="text-2xl font-semibold mb-3">
           Your favorite is empty
        </h2>
        <p className="text-gray-500">Add some products to see them here.</p>
        <GoToHomeBtn text={'Browse Products'}/>
      </div>
    );
  }

  return (
    <section>
      {/* Title page */}
      <div className="flex items-center gap-2 text-3xl text-blue-500 my-6 font-bold   dark:text-white">
        <Heart />
        <h1>Favorite</h1>
      </div>

      {/* favorite List  */}
      <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-6 mb-6">
        {favorite.map((item) => (
          <ProductCard product={item} key={item.id} />
        ))}
      </div>

      <button
        className="bg-red-700 hover:bg-red-800 text-white px-4 py-2 rounded-lg mt-7 mb-7 block ms-auto"
        onClick={() => clearFavorite()}
      >
        Clear Favorite
      </button>
      {/* Total Amount */}
    </section>
  );
}

export default WishList;
