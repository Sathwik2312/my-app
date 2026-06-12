"use client";

import Link from "next/link";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { cart } = useCart();

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("ctpCartId");
    localStorage.removeItem("ctpCartVersion");
    localStorage.removeItem("shippingDetails");

    alert("✅ Logged Out");

    window.location.href = "/login";
  };

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-2xl bg-slate-950/80 border-b border-white/10 shadow-2xl">
      <div className="max-w-7xl mx-auto px-6">
        <div className="h-20 flex items-center justify-between">

          {/* Logo */}
          <Link
            href="/products"
            className="flex items-center gap-3"
          >
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 flex items-center justify-center text-white font-bold text-lg shadow-lg">
              S
            </div>

            <div>
              <h1 className="text-2xl font-extrabold bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                MobiStore
              </h1>

              <p className="text-xs text-gray-400 -mt-1">
                NxtGen Devices
              </p>
            </div>
          </Link>

          {/* Search */}
          <div className="hidden lg:flex flex-1 max-w-xl mx-12">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search Premium Devices..."
                className="w-full pl-12 pr-4 py-3 rounded-2xl bg-white/5 border border-white/10 text-white placeholder:text-gray-500 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 transition"
              />

              <span className="absolute left-4 top-3.5 text-gray-400">
                🔍
              </span>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center gap-4">

            <Link
              href="/products"
              className="text-gray-300 hover:text-white transition font-medium"
            >
              Devices
            </Link>

            <button className="hidden md:flex items-center justify-center w-11 h-11 rounded-full bg-white/5 border border-white/10 text-xl hover:bg-white/10 transition">
              📱
            </button>

            <Link
              href="/orders"
              className="hidden md:flex items-center justify-center w-11 h-11 rounded-full bg-white/5 border border-white/10 text-xl hover:bg-white/10 transition"
            >
              📦
            </Link>

            <button
              onClick={handleLogout}
              className="flex items-center justify-center px-4 py-2 rounded-xl bg-red-500 hover:bg-red-600 text-white font-semibold transition"
            >
              Logout
            </button>

            <Link
              href="/cart"
              className="relative flex items-center gap-2 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white px-5 py-3 rounded-2xl font-semibold shadow-lg hover:shadow-purple-500/30 hover:scale-105 transition-all duration-300"
            >
              <span className="text-lg">🛒</span>

              <span>Cart</span>

              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 border-2 border-slate-950 text-white text-xs font-bold min-w-[24px] h-6 px-1 rounded-full flex items-center justify-center animate-pulse">
                  {cartCount}
                </span>
              )}
            </Link>

          </div>
        </div>
      </div>
    </nav>
  );
}