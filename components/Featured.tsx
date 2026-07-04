import { featuredProducts } from "@/data";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const Featured = () => {
  return (
    <div className="w-full overflow-x-scroll no-scrollbar text-red-500">
      {/* WRAPPER */}
      <div className="w-max flex">
        {featuredProducts.map((item) => (
          <div
            key={item.id}
            className="w-screen flex flex-col items-center justify-around p-4 hover:bg-fuchsia-50 transition-all duration-300 md:w-[50vw] xl:w-[33vw]"
          >
            {/* IMAGE CONTAINER — explicit fixed height for fill to work */}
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
            {/* TEXT CONTAINER */}
            <div className="flex flex-col items-center justify-center text-center gap-3 mt-4 w-full px-2">
              <Link href={`/product/${item.id}`}>
                <h1 className="text-xl font-bold uppercase xl:text-2xl hover:text-red-700 transition-colors">
                  {item.title}
                </h1>
              </Link>
              <p className="text-sm text-gray-500 line-clamp-2 max-w-xs">{item.desc}</p>
              <span className="text-xl font-bold">${item.price}</span>
              <Link
                href={`/product/${item.id}`}
                className="bg-red-500 text-white py-2 px-6 rounded-md hover:bg-red-600 transition-colors text-sm font-semibold uppercase"
              >
                Add to Cart
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Featured;