/** @format */
'use client'
import { useCartStore } from "@/store/cartStore";
import { BadgeDollarSign } from "lucide-react";

export default function CheckoutPage() {
  const cartItems = [
    { id: 1, name: "Product 1", quantity: 2, price: 50 },
    { id: 2, name: "Product 2", quantity: 1, price: 80 },
  ];

  

  const { cart, removeFromCart, updateQuantity, clearCart } = useCartStore();
  const total = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <section>
      <div className="flex items-center gap-2 text-3xl text-blue-500 my-6 font-bold   dark:text-white">
        <BadgeDollarSign/>
        <h1>Checkout</h1>
      </div>
      <div className="max-w-5xl mx-auto p-6 grid md:grid-cols-2 gap-8">
        {/* Title page */}

        {/* Order Summary */}
        <div className="border rounded p-4 h-fit">
          <h2 className="text-xl font-semibold mb-4">Order Summary</h2>

          <div className="space-y-3">
            {cart.map((item) => (
              <div key={item.id} className="flex justify-between border-b pb-2">
                <span>
                  {item.title} × {item.quantity}
                </span>
                <span>${item.price * item.quantity}</span>
              </div>
            ))}
          </div>

          <hr className="my-4" />

          <div className="flex justify-between text-lg font-bold">
            <span>Total:</span>
            <span>${total}</span>
          </div>
        </div>

        {/* Checkout Form */}
        <div>
          <form className="space-y-4">
            <input
              type="text"
              placeholder="Full Name"
              className="w-full border p-2 rounded"
            />

            <input
              type="email"
              placeholder="Email Address"
              className="w-full border p-2 rounded"
            />

            <input
              type="tel"
              placeholder="Phone Number"
              className="w-full border p-2 rounded"
            />

            <input
              type="text"
              placeholder="Shipping Address"
              className="w-full border p-2 rounded"
            />

            <select className="w-full border p-2 rounded dark:bg-gray-950">
              <option value="">Select Payment Method</option>
              <option value="cod">Cash on Delivery</option>
              <option value="card">Credit / Debit Card</option>
            </select>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white p-3 rounded hover:bg-blue-700"
            >
              Place Order
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
