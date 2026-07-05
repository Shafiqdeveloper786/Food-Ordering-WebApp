"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { useCart } from "@/context/CartContext";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

const CartPage = () => {
  const { items, totalItems, subtotal, removeItem, updateQty, clearCart } = useCart();
  const { data: session, status } = useSession();
  const router = useRouter();

  // Contact/Delivery details
  const [address, setAddress] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");

  // Payment selection
  const [paymentMethod, setPaymentMethod] = useState("COD"); // "COD" or "Card"

  // Card details state
  const [cardHolder, setCardHolder] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvc, setCardCvc] = useState("");

  // Order submission state
  const [isOrdering, setIsOrdering] = useState(false);
  const [orderError, setOrderError] = useState<string | null>(null);
  const [orderSuccess, setOrderSuccess] = useState<string | null>(null);

  const deliveryFee = subtotal >= 50 ? 0 : 4.99;
  const total = subtotal + deliveryFee;

  // Format Card Number (adds spaces every 4 digits)
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length > 16) value = value.slice(0, 16);
    const matches = value.match(/\d{1,4}/g);
    setCardNumber(matches ? matches.join(" ") : value);
  };

  // Format Expiry Date (MM/YY)
  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length > 4) value = value.slice(0, 4);
    if (value.length > 2) {
      setCardExpiry(`${value.slice(0, 2)}/${value.slice(2)}`);
    } else {
      setCardExpiry(value);
    }
  };

  // Format CVC
  const handleCvcChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "");
    setCardCvc(value.slice(0, 3));
  };

  const validateCheckout = () => {
    if (!address.trim()) {
      setOrderError("Please enter your delivery address.");
      return false;
    }
    if (address.trim().length < 5) {
      setOrderError("Delivery address must be at least 5 characters.");
      return false;
    }

    if (!phoneNumber.trim()) {
      setOrderError("Please enter your phone number.");
      return false;
    }

    // Phone validation regex
    const phoneRegex = /^\+?[0-9\s\-()]{10,20}$/;
    if (!phoneRegex.test(phoneNumber.trim())) {
      setOrderError("Please enter a valid phone number (10-20 digits).");
      return false;
    }

    // Validation for credit card if "Card" payment method is selected
    if (paymentMethod === "Card") {
      if (!cardHolder.trim()) {
        setOrderError("Please enter the cardholder's name.");
        return false;
      }
      const rawCardNum = cardNumber.replace(/\s/g, "");
      if (rawCardNum.length !== 16) {
        setOrderError("Please enter a valid 16-digit card number.");
        return false;
      }
      if (cardExpiry.length !== 5 || !cardExpiry.includes("/")) {
        setOrderError("Please enter card expiry in MM/YY format.");
        return false;
      }
      if (cardCvc.length !== 3) {
        setOrderError("Please enter a valid 3-digit CVC security code.");
        return false;
      }
    }

    return true;
  };

  const handleCheckout = async () => {
    setOrderError(null);

    if (status !== "authenticated") {
      router.push("/login?callbackUrl=/cart");
      return;
    }

    if (items.length === 0) {
      setOrderError("Your cart is empty.");
      return;
    }

    if (!validateCheckout()) {
      return;
    }

    setIsOrdering(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({
            itemId: i.itemId,
            name: i.name,
            price: i.price,
            quantity: i.quantity,
            option: i.option,
          })),
          deliveryAddress: address,
          phoneNumber: phoneNumber,
          paymentMethod,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setOrderError(data.error || "Failed to place order. Please try again.");
        return;
      }

      clearCart();
      setOrderSuccess(`Order placed successfully! Order ID: #ORD-${data.data._id.slice(-6).toUpperCase()}`);
      setTimeout(() => {
        router.push(`/orders/${data.data._id}`);
      }, 2000);
    } catch {
      setOrderError("A network error occurred. Please check your connection.");
    } finally {
      setIsOrdering(false);
    }
  };

  if (orderSuccess) {
    return (
      <div className="min-h-[calc(100vh-6rem)] md:min-h-[calc(100vh-9rem)] flex items-center justify-center bg-fuchsia-50">
        <div className="bg-white rounded-2xl shadow-xl p-10 text-center flex flex-col items-center gap-5 max-w-sm w-full mx-4">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
            <span className="text-4xl">✅</span>
          </div>
          <h2 className="text-2xl font-bold text-green-600">Order Placed!</h2>
          <p className="text-gray-500 text-sm">{orderSuccess}</p>
          <p className="text-xs text-gray-400">Redirecting you to order tracking...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-6rem)] md:min-h-[calc(100vh-9rem)] flex flex-col lg:flex-row text-red-500 bg-fuchsia-50/10">
      {/* CART ITEMS */}
      <div className="flex-1 p-4 md:p-6 flex flex-col lg:px-16 xl:px-32">
        <h1 className="text-2xl font-bold uppercase mb-6 border-b-2 border-red-200 pb-4 flex justify-between items-center">
          <span>Your Cart</span>
          {totalItems > 0 && (
            <span className="text-sm font-normal text-gray-400 normal-case">
              {totalItems} item{totalItems !== 1 ? "s" : ""}
            </span>
          )}
        </h1>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-6 py-20">
            <div className="relative w-32 h-32 opacity-20">
              <Image
                src="/cart.png"
                alt="Empty cart"
                fill
                className="object-contain"
                sizes="128px"
              />
            </div>
            <p className="text-xl text-gray-400 font-semibold">Your cart is empty!</p>
            <Link
              href="/menu"
              className="bg-red-500 text-white py-3 px-8 rounded-xl uppercase font-bold hover:bg-red-600 transition-colors shadow-md"
            >
              Browse Menu
            </Link>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {items.map((item) => (
              <div
                key={`${item.itemId}-${item.option}`}
                className="flex items-center gap-4 p-4 border border-red-100 rounded-xl hover:bg-fuchsia-50/50 transition-all duration-200 bg-white shadow-sm"
              >
                {/* IMAGE */}
                <div className="relative w-16 h-16 flex-shrink-0 rounded-lg overflow-hidden bg-red-50">
                  <Image
                    src={item.img}
                    alt={item.name}
                    fill
                    className="object-contain p-1"
                    sizes="64px"
                  />
                </div>

                {/* DETAILS */}
                <div className="flex-1 min-w-0">
                  <h2 className="uppercase font-bold text-sm truncate text-gray-800">{item.name}</h2>
                  {item.option && (
                    <span className="text-xs bg-red-50 text-red-500 font-medium px-2 py-0.5 rounded-full mt-1 inline-block">
                      {item.option}
                    </span>
                  )}
                  <p className="text-xs text-gray-400 mt-1">
                    ${item.price.toFixed(2)} each
                  </p>
                </div>

                {/* QUANTITY CONTROLS */}
                <div className="flex items-center gap-2 ring-1 ring-red-200 rounded-lg px-2.5 py-1.5 bg-white">
                  <button
                    onClick={() => updateQty(item.itemId, item.option, -1)}
                    className="font-bold text-base w-5 text-center hover:text-red-700 transition-colors text-red-500"
                  >
                    −
                  </button>
                  <span className="w-5 text-center font-bold text-sm text-gray-800">{item.quantity}</span>
                  <button
                    onClick={() => updateQty(item.itemId, item.option, 1)}
                    className="font-bold text-base w-5 text-center hover:text-red-700 transition-colors text-red-500"
                  >
                    +
                  </button>
                </div>

                {/* LINE PRICE */}
                <span className="font-bold text-sm w-16 text-right text-gray-800">
                  ${(item.price * item.quantity).toFixed(2)}
                </span>

                {/* REMOVE */}
                <button
                  onClick={() => removeItem(item.itemId, item.option)}
                  className="text-gray-300 hover:text-red-500 transition-colors font-bold text-lg w-8 text-center leading-none"
                  title="Remove item"
                >
                  ✕
                </button>
              </div>
            ))}

            <button
              onClick={clearCart}
              className="text-xs text-gray-400 hover:text-red-500 transition-colors mt-2 self-end underline underline-offset-2"
            >
              Clear cart
            </button>
          </div>
        )}
      </div>

      {/* ORDER SUMMARY + CHECKOUT */}
      <div className="p-6 bg-fuchsia-50/60 flex flex-col gap-4 lg:w-[420px] xl:w-[460px] lg:px-8 xl:px-10 border-l border-red-100">
        <h2 className="text-xl font-bold uppercase border-b-2 border-red-200 pb-3">
          Order Summary
        </h2>

        <div className="flex justify-between text-sm text-gray-600">
          <span>Subtotal ({totalItems} items)</span>
          <span className="font-semibold text-red-500">${subtotal.toFixed(2)}</span>
        </div>

        <div className="flex justify-between text-sm text-gray-600">
          <span>Delivery Fee</span>
          {deliveryFee === 0 ? (
            <span className="text-green-500 font-bold">FREE 🎉</span>
          ) : (
            <span className="font-semibold text-red-500">${deliveryFee.toFixed(2)}</span>
          )}
        </div>

        {deliveryFee > 0 && (
          <p className="text-xs text-gray-400 -mt-2 bg-yellow-50 border border-yellow-200 rounded-lg px-3 py-1.5">
            Add ${(50 - subtotal).toFixed(2)} more to unlock free delivery!
          </p>
        )}

        <hr className="border-red-200" />

        <div className="flex justify-between text-base">
          <span className="font-bold uppercase text-gray-700">Total</span>
          <span className="font-extrabold text-xl text-red-600">${total.toFixed(2)}</span>
        </div>

        <div className="border-t border-red-100 pt-3 flex flex-col gap-3">
          {/* DELIVERY ADDRESS */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-gray-500 flex items-center gap-1">
              <span>📍</span> Delivery Address *
            </label>
            <textarea
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Enter your street address, house/apartment number..."
              rows={2}
              className="p-3 ring-1 ring-red-200 rounded-xl text-sm text-gray-700 placeholder-gray-300 outline-none focus:ring-2 focus:ring-red-400 transition-all resize-none bg-white"
            />
          </div>

          {/* PHONE NUMBER */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-gray-500 flex items-center gap-1">
              <span>📞</span> Phone Number *
            </label>
            <input
              type="tel"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              placeholder="e.g. +92 300 1234567"
              className="p-3 ring-1 ring-red-200 rounded-xl text-sm text-gray-700 placeholder-gray-300 outline-none focus:ring-2 focus:ring-red-400 transition-all bg-white"
            />
          </div>

          {/* PAYMENT METHOD */}
          <div className="flex flex-col gap-1.5 mt-1">
            <label className="text-xs font-bold uppercase tracking-wider text-gray-500">
              💳 Payment Method
            </label>
            <div className="flex gap-3">
              {["COD", "Card"].map((method) => (
                <button
                  key={method}
                  type="button"
                  onClick={() => {
                    setPaymentMethod(method);
                    setOrderError(null);
                  }}
                  className={`flex-1 py-2.5 rounded-xl text-sm font-bold border-2 transition-all duration-200 ${
                    paymentMethod === method
                      ? "bg-red-500 border-red-500 text-white shadow-sm"
                      : "bg-white border-red-200 text-red-400 hover:border-red-400"
                  }`}
                >
                  {method === "COD" ? "💵 Cash on Delivery" : "💳 Credit Card"}
                </button>
              ))}
            </div>
          </div>

          {/* CREDIT CARD FIELDS */}
          {paymentMethod === "Card" && (
            <div className="bg-white border border-red-100 rounded-xl p-4 flex flex-col gap-3 shadow-inner mt-1 transition-all duration-300 animate-fadeIn">
              <span className="text-xs font-bold text-red-500 uppercase tracking-wider border-b border-red-50 pb-1 flex items-center gap-1">
                <span>🔒</span> Secure Card Payment
              </span>
              
              <div className="flex flex-col gap-1">
                <input
                  type="text"
                  placeholder="Cardholder Name"
                  value={cardHolder}
                  onChange={(e) => setCardHolder(e.target.value)}
                  className="p-2.5 border border-red-100 rounded-lg text-sm text-gray-700 outline-none focus:border-red-400"
                />
              </div>

              <div className="flex flex-col gap-1">
                <input
                  type="text"
                  placeholder="Card Number (16 Digits)"
                  value={cardNumber}
                  onChange={handleCardNumberChange}
                  className="p-2.5 border border-red-100 rounded-lg text-sm text-gray-700 outline-none focus:border-red-400 tracking-widest font-mono"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Expiry (MM/YY)"
                  value={cardExpiry}
                  onChange={handleExpiryChange}
                  className="p-2.5 border border-red-100 rounded-lg text-sm text-gray-700 outline-none focus:border-red-400 text-center font-mono"
                />
                <input
                  type="password"
                  placeholder="CVC/CVV"
                  value={cardCvc}
                  onChange={handleCvcChange}
                  className="p-2.5 border border-red-100 rounded-lg text-sm text-gray-700 outline-none focus:border-red-400 text-center font-mono"
                />
              </div>
            </div>
          )}
        </div>

        {/* DEFAULT TO COD NOTICE */}
        {paymentMethod === "Card" && (
          <div className="p-3 bg-blue-50/70 border border-blue-200 rounded-xl text-blue-700 text-[11px] font-medium leading-relaxed mt-1 flex items-start gap-2 shadow-sm">
            <span>ℹ️</span>
            <p>Note: If digital payment verification fails, the order will default to Cash on Delivery (COD).</p>
          </div>
        )}

        {/* ERROR MESSAGE */}
        {orderError && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-xs font-semibold flex items-center gap-1">
            <span>⚠️</span>
            <span>{orderError}</span>
          </div>
        )}

        {/* NOT LOGGED IN NOTICE */}
        {status === "unauthenticated" && (
          <p className="text-xs text-amber-600 bg-amber-50 border border-amber-200 rounded-xl p-3">
            You need to{" "}
            <Link href="/login?callbackUrl=/cart" className="underline font-bold">
              log in
            </Link>{" "}
            to place an order.
          </p>
        )}

        {/* CHECKOUT BUTTON */}
        <button
          onClick={handleCheckout}
          disabled={isOrdering || items.length === 0}
          className="bg-red-500 text-white py-4 px-6 rounded-xl uppercase font-bold hover:bg-red-600 transition-all tracking-wider disabled:bg-red-300 disabled:cursor-not-allowed shadow-md mt-2 flex items-center justify-center gap-2"
        >
          {isOrdering ? (
            <span className="flex items-center justify-center gap-2">
              <span className="animate-spin inline-block w-4.5 h-4.5 border-2 border-white border-t-transparent rounded-full" />
              Processing Order...
            </span>
          ) : status === "unauthenticated" ? (
            "Login to Checkout →"
          ) : (
            "Place Order →"
          )}
        </button>

        <Link
          href="/menu"
          className="text-center text-sm text-gray-400 hover:text-red-500 transition-colors underline underline-offset-2"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
};

export default CartPage;