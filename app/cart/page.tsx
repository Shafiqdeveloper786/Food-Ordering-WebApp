"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { featuredProducts } from "@/data";

// Dummy cart items using data from data.ts
const initialCartItems = [
  {
    id: 1,
    title: "Sicilian",
    img: "/temporary/p1.png",
    size: "Large",
    price: 30.9,
    quantity: 2,
  },
  {
    id: 2,
    title: "Bacon Deluxe",
    img: "/temporary/p2.png",
    size: "Medium",
    price: 33.9,
    quantity: 1,
  },
  {
    id: 3,
    title: "Bella Napoli",
    img: "/temporary/p3.png",
    size: "Small",
    price: 24.9,
    quantity: 1,
  },
];

const CartPage = () => {
  const [cartItems, setCartItems] = useState(initialCartItems);

  const removeItem = (id: number) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const updateQty = (id: number, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, quantity: Math.max(1, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const deliveryFee = subtotal >= 50 ? 0 : 4.99;
  const total = subtotal + deliveryFee;

  return (
    <div className="min-h-[calc(100vh-6rem)] md:min-h-[calc(100vh-9rem)] flex flex-col lg:flex-row text-red-500">
      {/* PRODUCTS CONTAINER */}
      <div className="flex-1 p-4 flex flex-col lg:px-20 xl:px-40">
        <h1 className="text-2xl font-bold uppercase mb-6 border-b-2 border-red-200 pb-4">
          Your Cart ({cartItems.reduce((s, i) => s + i.quantity, 0)} items)
        </h1>

        {cartItems.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-6 py-20">
            <div className="relative w-32 h-32 opacity-30">
              <Image src="/cart.png" alt="Empty cart" fill className="object-contain" />
            </div>
            <p className="text-xl text-gray-400 font-semibold">Your cart is empty!</p>
            <Link
              href="/menu"
              className="bg-red-500 text-white py-3 px-8 rounded-md uppercase font-bold hover:bg-red-600 transition-colors"
            >
              Browse Menu
            </Link>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 p-4 border border-red-100 rounded-lg hover:bg-fuchsia-50 transition-all duration-300"
              >
                {/* IMAGE */}
                <div className="relative w-20 h-20 flex-shrink-0">
                  <Image
                    src={item.img}
                    alt={item.title}
                    fill
                    className="object-contain"
                  />
                </div>

                {/* DETAILS */}
                <div className="flex-1">
                  <h2 className="uppercase text-lg font-bold">{item.title}</h2>
                  <span className="text-sm text-gray-500">{item.size}</span>
                </div>

                {/* QUANTITY CONTROLS */}
                <div className="flex items-center gap-2 ring-1 ring-red-300 rounded-md px-3 py-1">
                  <button
                    onClick={() => updateQty(item.id, -1)}
                    className="font-bold text-lg w-6 hover:text-red-700"
                  >
                    −
                  </button>
                  <span className="w-6 text-center font-semibold">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => updateQty(item.id, 1)}
                    className="font-bold text-lg w-6 hover:text-red-700"
                  >
                    +
                  </button>
                </div>

                {/* PRICE */}
                <h2 className="font-bold text-lg w-20 text-right">
                  ${(item.price * item.quantity).toFixed(2)}
                </h2>

                {/* REMOVE */}
                <button
                  onClick={() => removeItem(item.id)}
                  className="text-gray-400 hover:text-red-600 transition-colors font-bold text-lg w-8 text-center"
                  title="Remove item"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* PAYMENT CONTAINER */}
      <div className="p-6 bg-fuchsia-50 flex flex-col gap-5 justify-center lg:w-[380px] xl:w-[420px] lg:px-10 xl:px-14">
        <h2 className="text-xl font-bold uppercase border-b-2 border-red-200 pb-4">
          Order Summary
        </h2>

        <div className="flex justify-between text-base">
          <span>
            Subtotal ({cartItems.reduce((s, i) => s + i.quantity, 0)} items)
          </span>
          <span className="font-semibold">${subtotal.toFixed(2)}</span>
        </div>

        <div className="flex justify-between text-base">
          <span>Service Cost</span>
          <span className="font-semibold">$0.00</span>
        </div>

        <div className="flex justify-between text-base">
          <span>Delivery Cost</span>
          {deliveryFee === 0 ? (
            <span className="text-green-500 font-bold">FREE!</span>
          ) : (
            <span className="font-semibold">${deliveryFee.toFixed(2)}</span>
          )}
        </div>

        {deliveryFee > 0 && (
          <p className="text-xs text-gray-400">
            Add ${(50 - subtotal).toFixed(2)} more for free delivery
          </p>
        )}

        <hr className="border-red-200" />

        <div className="flex justify-between text-lg">
          <span className="font-bold uppercase">Total (Incl. VAT)</span>
          <span className="font-bold text-xl">${total.toFixed(2)}</span>
        </div>

        <button className="bg-red-500 text-white py-4 px-6 rounded-md uppercase font-bold hover:bg-red-600 transition-colors tracking-wider">
          Checkout →
        </button>

        <Link
          href="/menu"
          className="text-center text-sm text-gray-500 hover:text-red-500 transition-colors underline underline-offset-2"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
};

export default CartPage;