"use client";

import { featuredProducts } from "@/data";
import { useCart } from "@/context/CartContext";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";

const FeaturedCard = ({
  item,
}: {
  item: (typeof featuredProducts)[number];
}) => {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem({
      itemId: String(item.id),
      name: item.title,
      img: item.img || "/temporary/p1.png",
      price: item.price,
      quantity: 1,
      option: item.options?.[0]?.title ?? "",
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="w-screen max-w-full flex flex-col items-center justify-around p-4 hover:bg-fuchsia-50 transition-all duration-300 md:w-[50vw] xl:w-[33vw]">
      {/* IMAGE */}
      {item.img && (
        <Link
          href={`/product/${item.id}`}
          className="relative w-full h-52 md:h-64 xl:h-80 hover:rotate-[60deg] transition-all duration-500 block"
        >
          <Image
            src={item.img}
            alt={item.title}
            fill
            className="object-contain"
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          />
        </Link>
      )}

      {/* TEXT */}
      <div className="flex flex-col items-center justify-center text-center gap-3 mt-4 w-full px-2">
        <Link href={`/product/${item.id}`}>
          <h1 className="text-xl font-bold uppercase xl:text-2xl hover:text-red-700 transition-colors">
            {item.title}
          </h1>
        </Link>
        <p className="text-sm text-gray-500 line-clamp-2 max-w-xs">{item.desc}</p>
        <span className="text-xl font-bold">${item.price.toFixed(2)}</span>

        <button
          onClick={handleQuickAdd}
          className={`py-2 px-6 rounded-md text-sm font-semibold uppercase transition-all duration-300 ${
            added
              ? "bg-green-500 text-white scale-95"
              : "bg-red-500 hover:bg-red-600 text-white"
          }`}
        >
          {added ? "✓ Added!" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
};

const Featured = () => {
  return (
    <div className="w-full overflow-x-scroll no-scrollbar text-red-500">
      <div className="w-max flex">
        {featuredProducts.map((item) => (
          <FeaturedCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
};

export default Featured;