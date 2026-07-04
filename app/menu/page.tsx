import { menu } from "@/data";
import Link from "next/link";
import React from "react";

const MenuPage = () => {
  const categoryEmojis: Record<string, string> = {
    pastas: "🍝",
    burgers: "🍔",
    pizzas: "🍕",
  };

  const categoryColors: Record<string, string> = {
    pastas: "from-orange-400 to-red-500",
    burgers: "from-yellow-500 to-orange-600",
    pizzas: "from-red-500 to-pink-600",
  };

  return (
    <div className="min-h-[calc(100vh-6rem)] md:min-h-[calc(100vh-9rem)]">
      {/* PAGE HEADER */}
      <div className="text-center py-12 px-4 bg-fuchsia-50 border-b-2 border-red-100">
        <h1 className="text-4xl md:text-5xl font-bold text-red-500 uppercase mb-3">
          Our Menu
        </h1>
        <p className="text-gray-500 max-w-xl mx-auto text-sm md:text-base">
          Explore our handcrafted selections — from sizzling burgers to authentic Italian
          pastas and stone-baked pizzas.
        </p>
      </div>

      {/* MENU CATEGORIES */}
      <div className="p-6 lg:px-20 xl:px-40 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {menu.map((category) => (
            <Link
              href={`/menu/${category.slug}`}
              key={category.id}
              className="group block"
            >
              <div className="relative h-64 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer">
                {/* Gradient Background (always visible, no image dependency) */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${categoryColors[category.slug] ?? "from-red-400 to-red-600"}`}
                />

                {/* Emoji Icon */}
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-white">
                  <span className="text-7xl group-hover:scale-110 transition-transform duration-500">
                    {categoryEmojis[category.slug] ?? "🍽️"}
                  </span>
                  <h2 className="text-2xl font-bold uppercase tracking-wide">
                    {category.title}
                  </h2>
                  <p className="text-sm text-white/80 text-center px-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {category.desc}
                  </p>
                  <span className="text-xs font-bold uppercase tracking-widest border border-white/50 px-4 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300">
                    Explore →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* POPULAR SECTION */}
        <div className="mt-16 text-center">
          <h2 className="text-2xl font-bold text-red-500 uppercase mb-2">Popular Right Now</h2>
          <p className="text-gray-400 text-sm mb-8">Our customers&apos; all-time favourites</p>
          <div className="flex flex-wrap justify-center gap-3">
            {["Sicilian Pizza", "Bacon Deluxe", "Garlic Parmesan", "Margherita Magic", "Hawaiian Teriyaki"].map(
              (item) => (
                <span
                  key={item}
                  className="px-4 py-2 bg-fuchsia-50 border border-red-200 text-red-500 rounded-full text-sm font-semibold hover:bg-red-500 hover:text-white transition-colors duration-200 cursor-pointer"
                >
                  {item}
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MenuPage;