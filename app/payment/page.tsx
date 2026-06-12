"use client";

import { useCart } from "../context/CartContext";
import { useRouter } from "next/navigation";

export default function PaymentPage() {
  const { cart } = useCart();
  const router = useRouter();

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

 const handlePayment = async () => {
  try {
    const cartId =
      localStorage.getItem("ctpCartId");

    const version =
      localStorage.getItem("ctpCartVersion");

    const shippingDetails =
      JSON.parse(
        localStorage.getItem(
          "shippingDetails"
        ) || "{}"
      );

    const shippingRes =
      await fetch(
        "/api/cart/set-shipping",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            cartId,
            version: Number(version),
            address:
              shippingDetails,
          }),
        }
      );

    const shippingData =
      await shippingRes.json();

    if (!shippingData.success) {
      alert(
        shippingData.message
      );
      return;
    }

    const updatedVersion =
      shippingData.cart.version;

    const orderRes =
      await fetch(
        "/api/order/create",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            cartId,
            version:
              updatedVersion,
          }),
        }
      );

    const orderData =
      await orderRes.json();

    console.log(
      "ORDER:",
      orderData
    );

    if (orderData.success) {
      alert(
        "✅ Payment Successful"
      );

      router.push("/orders");
    } else {
      alert(
        JSON.stringify(
          orderData,
          null,
          2
        )
      );
    }
  } catch (error) {
    console.error(error);

    alert("Payment Failed");
  }
};

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(79,70,229,0.35),transparent_40%),radial-gradient(circle_at_bottom_right,rgba(168,85,247,0.25),transparent_40%),#020617] py-12 px-6">

      <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-8">

        {/* Payment Form */}
        <div className="lg:col-span-2 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">

          <h1 className="text-4xl font-bold text-white mb-8">
            💳 Payment
          </h1>

          <div className="space-y-5">

            <input
              type="text"
              placeholder="Card Holder Name"
              className="w-full p-4 rounded-2xl bg-white/10 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
            />

            <input
              type="text"
              placeholder="Card Number"
              className="w-full p-4 rounded-2xl bg-white/10 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
            />

            <div className="grid grid-cols-2 gap-4">

              <input
                type="text"
                placeholder="MM/YY"
                className="w-full p-4 rounded-2xl bg-white/10 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
              />

              <input
                type="password"
                placeholder="CVV"
                className="w-full p-4 rounded-2xl bg-white/10 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
              />

            </div>

            <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-2xl p-4 text-indigo-300">
              🔒 Your payment information is encrypted and secure.
            </div>

          </div>

        </div>

        {/* Order Summary */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-2xl h-fit">

          <h2 className="text-2xl font-bold text-white mb-6">
            Order Summary
          </h2>

          <div className="space-y-3">

            {cart.map((item) => (
              <div
                key={item.id}
                className="flex justify-between text-gray-300"
              >
                <span>
                  {item.name} × {item.quantity}
                </span>

                <span>
                  ₹
                  {item.price *
                    item.quantity}
                </span>
              </div>
            ))}

          </div>

          <hr className="border-white/10 my-6" />

          <div className="flex justify-between text-2xl font-bold text-white">

            <span>Total</span>

            <span className="text-green-400">
              ₹{total}
            </span>

          </div>

          <button
            onClick={handlePayment}
            className="w-full mt-8 bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 py-4 rounded-2xl text-white font-bold text-lg hover:scale-105 transition-all shadow-lg"
          >
            Pay ₹{total}
          </button>

          <div className="mt-6 text-center text-gray-400 text-sm">
            Visa • Mastercard • RuPay • UPI
          </div>

        </div>

      </div>

    </main>
  );
}