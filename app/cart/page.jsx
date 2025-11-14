/** @format */

"use client";
import React from "react";
import { useCartStore } from "@/store/cartStore";
import toast from "react-hot-toast";
import { ShoppingCart } from "lucide-react";
import GoToHomeBtn from "@/components/GoToHomeBtn";
import Link from "next/link";
function CartPage() {
  const { cart, removeFromCart, updateQuantity, clearCart } = useCartStore();

  if (cart.length === 0) {
    return (
      <div className="p-10 text-center">
        <h2 className="text-2xl font-semibold mb-3">Your cart is empty</h2>
        <p className="text-gray-500">Add some products to see them here.</p>
        <GoToHomeBtn text={'Browse Products'}/>
      </div>
    );
  }

  return (
    <section>
      {/* Title page */}
      <div className="flex items-center gap-2 text-3xl text-blue-500 my-6 font-bold   dark:text-white">
        <ShoppingCart />
        <h1>Cart</h1>
      </div>

      {/* Cart List  */}

      {cart.map((item) => (
        <div
          key={item.id}
          className="flex flex-col sm:flex-row sm:items-center items-start justify-between border-b py-3"
        >
          <div className="flex items-center gap-5 ">
            <img
              src={item.image}
              alt={item.title}
              className="object-contain h-20 "
            />
            <div>
              <h3 className="font-medium">{item.title}</h3>

              <p className="text-gray-600 mt-1 ">
                $ {item.price * item.quantity || item.price}
              </p>
            </div>
          </div>

          <div className="flex items-center  sm:w-1/4 w-full mt-2 sm:mt-0 justify-between">
            <div className="flex items-center gap-3  ">
              <button
                onClick={() =>
                  updateQuantity(item.id, Math.max(1, item.quantity - 1))
                }
                className="px-3 py-1 bg-gray-300 dark:bg-gray-800 rounded hover:bg-gray-400 dark:hover:bg-gray-700 transition cursor-pointer select-none"
              >
                -
              </button>
              <span className="font-bold">{item.quantity}</span>
              <button
                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                className="px-3 py-1 bg-gray-300 dark:bg-gray-800 rounded hover:bg-gray-400 dark:hover:bg-gray-700 transition cursor-pointer select-none"
              >
                +
              </button>
            </div>

            <button
              onClick={() => {
                removeFromCart(item.id);
                toast.success("Removed from cart");
              }}
              className="cursor-pointer bg-red-700 hover:bg-red-800 text-white  px-3 py-2 rounded-md transition-colors"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
      <button
        className="bg-red-700 hover:bg-red-800 text-white px-4 py-2 rounded-lg mt-7 block ms-auto"
        onClick={() => clearCart()}
      >
        Clear Cart
      </button>
      {/* Total Amount */}
      <div className="text-right mt-7 border-t pt-7 border-b pb-7 flex flex-col sm:flex-row  gap-3 sm:gap-0 items-center justify-between">
        <h3 className="text-xl font-semibold">
          Total: $
          {cart
            .reduce((total, item) => total + item.price * item.quantity, 0)
            .toFixed(2)}
        </h3>

        <Link href={'/checkout'} className=" bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg cursor-pointer">
          Proceed to Checkout
        </Link>
      </div>
    </section>
  );
}

export default CartPage;
