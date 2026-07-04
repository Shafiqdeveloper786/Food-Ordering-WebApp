import Image from "next/image";
import React from "react";

// Dummy orders data
const orders = [
  {
    id: "#ORD-2024-001",
    date: "July 2, 2026",
    status: "Delivered",
    statusColor: "text-green-500 bg-green-50",
    items: [
      { title: "Sicilian", size: "Large", qty: 2, price: 30.9 },
      { title: "Bella Napoli", size: "Small", qty: 1, price: 24.9 },
    ],
    total: 86.7,
    img: "/temporary/p1.png",
  },
  {
    id: "#ORD-2024-002",
    date: "June 28, 2026",
    status: "On the Way",
    statusColor: "text-orange-500 bg-orange-50",
    items: [
      { title: "Bacon Deluxe", size: "Medium", qty: 1, price: 33.9 },
      { title: "Hawaiian Teriyaki", size: "Large", qty: 1, price: 35.9 },
    ],
    total: 69.8,
    img: "/temporary/p2.png",
  },
  {
    id: "#ORD-2024-003",
    date: "June 20, 2026",
    status: "Preparing",
    statusColor: "text-blue-500 bg-blue-50",
    items: [
      { title: "Mediterranean Delight", size: "Medium", qty: 1, price: 36.9 },
      { title: "Margherita Magic", size: "Small", qty: 2, price: 24.9 },
    ],
    total: 86.7,
    img: "/temporary/p8.png",
  },
];

const statusSteps = ["Received", "Preparing", "On the Way", "Delivered"];

const getStepIndex = (status: string) => statusSteps.indexOf(status);

const OrdersPage = () => {
  return (
    <div className="min-h-[calc(100vh-6rem)] md:min-h-[calc(100vh-9rem)] p-4 lg:px-20 xl:px-40 text-red-500">
      <h1 className="text-2xl font-bold uppercase mb-8 border-b-2 border-red-200 pb-4">
        My Orders
      </h1>

      <div className="flex flex-col gap-8">
        {orders.map((order) => (
          <div
            key={order.id}
            className="border border-red-100 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
          >
            {/* ORDER HEADER */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 p-4 bg-fuchsia-50 border-b border-red-100">
              <div className="flex flex-col gap-1">
                <span className="font-bold text-lg">{order.id}</span>
                <span className="text-sm text-gray-400">{order.date}</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-bold text-lg">
                  ${order.total.toFixed(2)}
                </span>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-semibold ${order.statusColor}`}
                >
                  {order.status}
                </span>
              </div>
            </div>

            {/* ORDER ITEMS */}
            <div className="p-4 flex flex-col gap-3">
              {order.items.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="relative w-12 h-12 flex-shrink-0">
                      <Image
                        src={order.img}
                        alt={item.title}
                        fill
                        className="object-contain"
                      />
                    </div>
                    <div>
                      <p className="font-semibold uppercase text-sm">
                        {item.title}
                      </p>
                      <p className="text-xs text-gray-400">
                        {item.size} × {item.qty}
                      </p>
                    </div>
                  </div>
                  <span className="font-bold text-sm">
                    ${(item.price * item.qty).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            {/* PROGRESS TRACKER */}
            <div className="p-4 border-t border-red-100">
              <p className="text-xs text-gray-400 mb-3 uppercase tracking-wider font-semibold">
                Order Progress
              </p>
              <div className="flex items-center justify-between relative">
                {/* Progress line background */}
                <div className="absolute top-4 left-0 right-0 h-1 bg-red-100 z-0" />
                {/* Progress line filled */}
                <div
                  className="absolute top-4 left-0 h-1 bg-red-500 z-0 transition-all duration-500"
                  style={{
                    width: `${(getStepIndex(order.status) / (statusSteps.length - 1)) * 100}%`,
                  }}
                />
                {statusSteps.map((step, idx) => {
                  const isCompleted = idx <= getStepIndex(order.status);
                  return (
                    <div
                      key={step}
                      className="flex flex-col items-center gap-2 z-10"
                    >
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all duration-300 ${
                          isCompleted
                            ? "bg-red-500 border-red-500 text-white"
                            : "bg-white border-red-200 text-red-200"
                        }`}
                      >
                        {isCompleted ? "✓" : idx + 1}
                      </div>
                      <span
                        className={`text-xs text-center max-w-[60px] ${
                          isCompleted ? "text-red-500 font-semibold" : "text-gray-300"
                        }`}
                      >
                        {step}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrdersPage;