import { allProducts, burgers, pastas, pizzas } from "@/data";
import Image from "next/image";
import Link from "next/link";
import React from "react";

type Props = {
  params: Promise<{ category: string }>;
};

const categoryMeta: Record<string, { title: string; emoji: string; desc: string }> = {
  pizzas: {
    title: "Cheesy Pizzas",
    emoji: "🍕",
    desc: "Stone-baked perfection with fresh toppings and melted cheese.",
  },
  burgers: {
    title: "Juicy Burgers",
    emoji: "🍔",
    desc: "Flame-grilled patties with bold flavors and gourmet toppings.",
  },
  pastas: {
    title: "Italian Pastas",
    emoji: "🍝",
    desc: "Handmade pasta with authentic Italian sauces and fresh herbs.",
  },
};

const getProductsByCategory = (category: string) => {
  switch (category) {
    case "pizzas":
      return pizzas;
    case "burgers":
      return burgers;
    case "pastas":
      return pastas;
    default:
      return allProducts;
  }
};

const CategoryPage = async ({ params }: Props) => {
  const { category } = await params;
  const products = getProductsByCategory(category);
  const meta = categoryMeta[category] ?? {
    title: category.charAt(0).toUpperCase() + category.slice(1),
    emoji: "🍽️",
    desc: "Explore our delicious selection.",
  };

  return (
    <div className="min-h-screen">
      {/* PAGE HEADER */}
      <div className="text-center py-10 px-4 bg-fuchsia-50 border-b-2 border-red-100">
        <span className="text-5xl">{meta.emoji}</span>
        <h1 className="text-3xl md:text-4xl font-bold text-red-500 uppercase mt-3 mb-2">
          {meta.title}
        </h1>
        <p className="text-gray-500 max-w-md mx-auto text-sm">{meta.desc}</p>
        <Link
          href="/menu"
          className="inline-block mt-4 text-xs text-red-400 hover:text-red-600 underline underline-offset-2 uppercase tracking-wider"
        >
          ← Back to Menu
        </Link>
      </div>

      {/* PRODUCTS GRID */}
      {products.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-32 text-red-300 gap-4 text-center px-4">
          <span className="text-6xl">😢</span>
          <p className="text-xl font-semibold">No items found in this category.</p>
          <Link
            href="/menu"
            className="bg-red-500 text-white py-2 px-6 rounded-md hover:bg-red-600 transition-colors"
          >
            Back to Menu
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 text-red-500">
          {products.map((item) => (
            <Link
              className="border-r border-b border-red-100 p-4 flex flex-col justify-between group odd:bg-fuchsia-50 hover:bg-fuchsia-100 transition-colors duration-300 min-h-[320px] sm:min-h-[380px]"
              href={`/product/${item.id}`}
              key={item.id}
            >
              {/* IMAGE CONTAINER — fixed height */}
              {item.img && (
                <div className="relative w-full h-48 sm:h-56 group-hover:scale-105 transition-transform duration-500">
                  <Image
                    src={item.img}
                    alt={item.title}
                    fill
                    className="object-contain"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
              )}
              {/* TEXT CONTAINER */}
              <div className="flex items-center justify-between font-bold mt-3">
                <h1 className="text-lg md:text-xl uppercase">{item.title}</h1>
                <div className="flex items-center gap-2">
                  <h2 className="group-hover:hidden text-base">${item.price}</h2>
                  <span className="hidden group-hover:block uppercase bg-red-500 text-white px-3 py-1.5 rounded-md text-sm">
                    View →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default CategoryPage;