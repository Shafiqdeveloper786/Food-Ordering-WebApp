"use client";

import Link from "next/link";
import React from "react";
import { useCart } from "@/context/CartContext";
import { ShoppingCart } from "lucide-react";

const CartIcon = () => {
  const { totalItems } = useCart();

  return (
    <Link href="/cart" className="relative flex items-center p-1.5 text-gray-700 hover:text-red-500 transition-colors duration-200" aria-label="Shopping Cart">
      <ShoppingCart className="w-6 h-6 md:w-5 md:h-5" />
      {totalItems > 0 && (
        <span className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-4.5 h-4.5 flex items-center justify-center text-[10px] font-extrabold border border-white shadow-sm">
          {totalItems}
        </span>
      )}
    </Link>
  );
};

export default CartIcon;