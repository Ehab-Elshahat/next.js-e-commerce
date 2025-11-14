/** @format */

"use client";

import { useEffect, useState } from "react";

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    // ✅ لاحقًا سنجلب البيانات من Firebase
    // الآن هنحط بيانات مؤقتة للعرض
    setOrders([
      {
        id: "ORD-001",
        date: "2025-11-05",
        total: 320,
        status: "Pending",
      },
      {
        id: "ORD-002",
        date: "2025-10-28",
        total: 550,
        status: "Delivered",
      },
      {
        id: "ORD-003",
        date: "2025-10-10",
        total: 120,
        status: "Shipped",
      },
    ]);
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case "Pending":
        return "bg-yellow-100 text-yellow-700";
      case "Shipped":
        return "bg-blue-100 text-blue-700";
      case "Delivered":
        return "bg-green-100 text-green-700";
      case "Cancelled":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Your Orders</h1>

      {orders.length === 0 ? (
        <p className="text-gray-600">No orders found.</p>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="border border-gray-300 dark:border-gray-600 rounded-lg p-4 shadow-sm hover:shadow-md transition"
            >
              <div className="flex justify-between items-center mb-2">
                <h2 className="font-semibold text-lg">{order.id}</h2>
                <span
                  className={`px-3 py-1 text-sm rounded-full ${getStatusColor(
                    order.status
                  )}`}
                >
                  {order.status}
                </span>
              </div>

              <p className="text-sm text-gray-600">Date: {order.date}</p>
              <p className="text-sm text-gray-600">Total: ${order.total}</p>

              <button className="mt-3 text-sm text-blue-600 hover:underline">
                View Details
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
