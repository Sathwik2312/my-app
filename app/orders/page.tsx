"use client";

import { useEffect, useState } from "react";

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetch("/api/orders")
      .then((res) => res.json())
      .then((data) => {
        setOrders(data.orders || []);
      })
      .catch((err) => console.error(err));
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Confirmed":
        return "text-green-400";

      case "Open":
        return "text-yellow-400";

      case "Cancelled":
        return "text-red-400";

      default:
        return "text-gray-400";
    }
  };

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(79,70,229,0.35),transparent_40%),radial-gradient(circle_at_bottom_right,rgba(168,85,247,0.25),transparent_40%),#020617] p-8">
      
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-10">
          <h1 className="text-5xl font-bold text-white mb-2">
            📦 My Orders
          </h1>

          <p className="text-gray-400">
            {orders.length} Orders Found
          </p>
        </div>

        {/* Empty State */}
        {orders.length === 0 ? (
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-10 text-center">
            <h2 className="text-2xl font-bold text-white">
              No Orders Found
            </h2>

            <p className="text-gray-400 mt-2">
              Start shopping to see your orders here.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order: any) => (
              <div
                key={order.id}
                className="
                  bg-white/5
                  backdrop-blur-xl
                  border
                  border-white/10
                  rounded-3xl
                  p-6
                  shadow-xl
                  hover:border-purple-500/40
                  hover:shadow-purple-500/10
                  transition-all
                "
              >
                <div className="flex flex-col md:flex-row md:justify-between gap-4">

                  <div>
                    <h2 className="text-white font-bold text-lg">
                      Order ID
                    </h2>

                    <p className="text-gray-400 break-all mt-1">
                      {order.id}
                    </p>
                  </div>

                  <div className="text-right">
                    <p
                      className={`font-bold text-lg ${getStatusColor(
                        order.orderState
                      )}`}
                    >
                      {order.orderState}
                    </p>

                    <p className="text-gray-400 text-sm">
                      {new Date(
                        order.createdAt
                      ).toLocaleDateString()}
                    </p>
                  </div>

                </div>

                <div className="border-t border-white/10 mt-5 pt-5 flex justify-between items-center">

                  <div>
                    <p className="text-gray-400 text-sm">
                      Order Total
                    </p>

                    <h3 className="text-3xl font-bold text-green-400">
                      ₹
                      {order.totalPrice.centAmount /
                        100}
                    </h3>
                  </div>

                  <div className="px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 font-semibold">
                    ✓ Secure Order
                  </div>

                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </main>
  );
}