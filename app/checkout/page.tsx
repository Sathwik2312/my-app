"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "../context/CartContext";

export default function CheckoutPage() {
  const { cart } = useCart();
  const router = useRouter();

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handlePlaceOrder = () => {
    if (
      !form.fullName ||
      !form.email ||
      !form.phone ||
      !form.address ||
      !form.city ||
      !form.state ||
      !form.pincode
    ) {
      alert("Please fill all shipping details");
      return;
    }

    localStorage.setItem(
      "shippingDetails",
      JSON.stringify(form)
    );

    alert("Redirecting to Payment Page...");

    router.push("/payment");
  };

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(79,70,229,0.35),transparent_40%),radial-gradient(circle_at_bottom_right,rgba(168,85,247,0.25),transparent_40%),#020617] py-10 px-6">
      <div className="max-w-7xl mx-auto">

        <div className="mb-10">
          <h1 className="text-5xl font-extrabold text-white">
            Checkout
          </h1>

          <p className="text-gray-400 mt-2">
            Complete your shipping details
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">

          {/* Shipping Details */}
          <div className="lg:col-span-2 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl p-8">

            <h2 className="text-2xl font-bold text-white mb-6">
              🚚 Shipping Details
            </h2>

            <div className="grid gap-5">

              <input
                type="text"
                name="fullName"
                placeholder="Full Name"
                value={form.fullName}
                onChange={handleChange}
                className="w-full bg-slate-900/50 border border-white/10 text-white placeholder-gray-400 rounded-xl p-4 focus:outline-none focus:border-indigo-500"
              />

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={form.email}
                onChange={handleChange}
                className="w-full bg-slate-900/50 border border-white/10 text-white placeholder-gray-400 rounded-xl p-4 focus:outline-none focus:border-indigo-500"
              />

              <input
                type="text"
                name="phone"
                placeholder="Phone Number"
                value={form.phone}
                onChange={handleChange}
                className="w-full bg-slate-900/50 border border-white/10 text-white placeholder-gray-400 rounded-xl p-4 focus:outline-none focus:border-indigo-500"
              />

              <input
                type="text"
                name="address"
                placeholder="Address"
                value={form.address}
                onChange={handleChange}
                className="w-full bg-slate-900/50 border border-white/10 text-white placeholder-gray-400 rounded-xl p-4 focus:outline-none focus:border-indigo-500"
              />

              <input
                type="text"
                name="city"
                placeholder="City"
                value={form.city}
                onChange={handleChange}
                className="w-full bg-slate-900/50 border border-white/10 text-white placeholder-gray-400 rounded-xl p-4 focus:outline-none focus:border-indigo-500"
              />

              <input
                type="text"
                name="state"
                placeholder="State"
                value={form.state}
                onChange={handleChange}
                className="w-full bg-slate-900/50 border border-white/10 text-white placeholder-gray-400 rounded-xl p-4 focus:outline-none focus:border-indigo-500"
              />

              <input
                type="text"
                name="pincode"
                placeholder="Pincode"
                value={form.pincode}
                onChange={handleChange}
                className="w-full bg-slate-900/50 border border-white/10 text-white placeholder-gray-400 rounded-xl p-4 focus:outline-none focus:border-indigo-500"
              />

            </div>
          </div>

          {/* Order Summary */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl p-8 h-fit sticky top-28">

            <h2 className="text-3xl font-bold text-white mb-8">
              📦 Order Summary
            </h2>

            <div className="space-y-4">

              {cart.length === 0 ? (
                <p className="text-gray-400">
                  Your cart is empty
                </p>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-between items-center"
                  >
                    <div>
                      <p className="font-medium text-white">
                        {item.name}
                      </p>

                      <p className="text-sm text-gray-500">
                        Qty: {item.quantity}
                      </p>
                    </div>

                    <span className="font-semibold text-white">
                      ₹{item.price * item.quantity}
                    </span>
                  </div>
                ))
              )}

            </div>

            <hr className="my-6 border-white/10" />

            <div className="flex justify-between text-gray-300 mb-3">
              <span>Subtotal</span>
              <span>₹{total}</span>
            </div>

            <div className="flex justify-between text-gray-300 mb-3">
              <span>Shipping</span>
              <span className="text-green-400">
                FREE
              </span>
            </div>

            <hr className="my-6 border-white/10" />

            <div className="flex justify-between text-2xl font-bold text-white">
              <span>Total</span>
              <span>₹{total}</span>
            </div>

            <button
              onClick={handlePlaceOrder}
              className="w-full mt-8 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:scale-[1.02] text-white py-4 rounded-2xl font-bold text-lg shadow-xl transition-all duration-300"
            >
              💳 Continue To Payment
            </button>

            <div className="mt-6 flex justify-center gap-4 text-sm text-gray-400">
              <span>🔒 Secure</span>
              <span>💳 Safe Payment</span>
              <span>🚚 Fast Delivery</span>
            </div>

          </div>

        </div>
      </div>
    </main>
  );
}