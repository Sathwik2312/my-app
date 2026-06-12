"use client";

import { useCart } from "../context/CartContext";
import Link from "next/link";

export default function CartPage() {
  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
  } = useCart();

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-black py-10 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-10">
          <h1 className="text-5xl font-extrabold text-white">
            🛒 Shopping Cart
          </h1>

          <p className="text-gray-400 mt-2">
            Review your selected items before checkout
          </p>
        </div>

        {cart.length === 0 ? (
          <div className="bg-slate-900/70 backdrop-blur-xl border border-slate-700 rounded-3xl p-12 text-center shadow-2xl">

            <div className="text-7xl mb-6">🛒</div>

            <h2 className="text-3xl font-bold text-white">
              Your Cart is Empty
            </h2>

            <p className="text-gray-400 mt-3">
              Looks like you haven't added anything yet.
            </p>

            <Link
              href="/products"
              className="inline-block mt-8 bg-gradient-to-r from-indigo-600 to-purple-600 hover:scale-105 transition-all text-white px-8 py-4 rounded-2xl font-bold shadow-lg"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">

            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-6">

              {cart.map((item) => (
                <div
                  key={item.id}
                  className="bg-slate-900/70 backdrop-blur-xl border border-slate-700 rounded-3xl shadow-2xl p-6 flex gap-6 hover:border-indigo-500 transition-all"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-36 h-36 object-cover rounded-2xl"
                  />

                  <div className="flex-1">

                    <h2 className="text-2xl font-bold text-white">
                      {item.name}
                    </h2>

                    <p className="text-3xl font-bold text-green-400 mt-3">
                      ₹{item.price}
                    </p>

                    <div className="flex items-center gap-4 mt-6">

                      <button
                        onClick={() => decreaseQuantity(item.id)}
                        className="bg-slate-800 hover:bg-indigo-600 text-white px-4 py-2 rounded-xl transition"
                      >
                        −
                      </button>

                      <span className="text-xl font-bold text-white">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => increaseQuantity(item.id)}
                        className="bg-slate-800 hover:bg-indigo-600 text-white px-4 py-2 rounded-xl transition"
                      >
                        +
                      </button>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="mt-5 text-red-400 hover:text-red-500 font-semibold transition"
                    >
                      🗑 Remove Item
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="bg-slate-900/70 backdrop-blur-xl border border-slate-700 rounded-3xl shadow-2xl p-8 h-fit sticky top-24">

              <h2 className="text-3xl font-bold text-white mb-8">
                Order Summary
              </h2>

              <div className="space-y-5">

                <div className="flex justify-between text-gray-300">
                  <span>Subtotal</span>
                  <span>₹{total}</span>
                </div>

                <div className="flex justify-between text-gray-300">
                  <span>Shipping</span>
                  <span className="text-green-400 font-semibold">
                    FREE
                  </span>
                </div>

                <div className="flex justify-between text-gray-300">
                  <span>Tax</span>
                  <span>₹0</span>
                </div>

                <hr className="border-slate-700" />

                <div className="flex justify-between text-2xl font-bold text-white">
                  <span>Total</span>
                  <span>₹{total}</span>
                </div>
              </div>

              <Link href="/checkout">
                <button className="w-full mt-8 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:scale-105 text-white py-4 rounded-2xl font-bold shadow-xl transition-all">
                  Proceed to Checkout →
                </button>
              </Link>

              <div className="mt-8 border-t border-slate-700 pt-6">

                <div className="space-y-3 text-sm text-gray-400">

                  <p>🔒 Secure Payments</p>

                  <p>🚚 Fast Delivery</p>

                  <p>💳 Multiple Payment Methods</p>

                  <p>⭐ Premium Shopping Experience</p>

                </div>
              </div>
            </div>

          </div>
        )}
      </div>
    </main>
  );
}