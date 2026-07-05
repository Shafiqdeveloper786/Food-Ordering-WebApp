import Price from "@/components/Price";
import { allProducts } from "@/data";
import Image from "next/image";
import Link from "next/link";
import React from "react";

type Props = {
  params: Promise<{ id: string }>;
};

const SingleProductPage = async ({ params }: Props) => {
  const { id } = await params;
  const product = allProducts.find((p) => p.id === parseInt(id));

  // Fallback if product not found
  if (!product) {
    return (
      <div className="min-h-[calc(100vh-6rem)] flex flex-col items-center justify-center gap-6 text-red-500 p-8 text-center">
        <span className="text-8xl">😕</span>
        <h1 className="text-3xl font-bold">Product Not Found</h1>
        <p className="text-gray-400">
          This product doesn&apos;t exist or has been removed.
        </p>
        <Link
          href="/menu"
          className="bg-red-500 text-white py-3 px-8 rounded-md hover:bg-red-600 transition-colors uppercase font-bold"
        >
          Browse Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="p-4 lg:px-20 xl:px-40 text-red-500">
      {/* BREADCRUMB */}
      <div className="py-4 text-xs text-gray-400 uppercase tracking-wider flex gap-1 flex-wrap">
        <Link href="/menu" className="hover:text-red-500 transition-colors">
          Menu
        </Link>
        <span>/</span>
        <Link
          href={`/menu/${product.category}`}
          className="hover:text-red-500 transition-colors capitalize"
        >
          {product.category}
        </Link>
        <span>/</span>
        <span className="text-red-400">{product.title}</span>
      </div>

      {/* MAIN CONTENT */}
      <div className="flex flex-col md:flex-row md:gap-12 md:items-start md:py-8">
        {/* IMAGE CONTAINER — fixed height so fill works */}
        {product.img && (
          <div className="relative w-full h-64 sm:h-80 md:w-1/2 md:h-[480px] flex-shrink-0 rounded-2xl overflow-hidden bg-fuchsia-50">
            <Image
              src={product.img}
              alt={product.title}
              fill
              className="object-contain p-4"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
          </div>
        )}

        {/* TEXT CONTAINER */}
        <div className="flex flex-col gap-5 mt-6 md:mt-0 md:w-1/2 md:py-4">
          {/* Category badge */}
          <span className="inline-block px-3 py-1 bg-red-100 text-red-500 text-xs font-bold uppercase tracking-widest rounded-full w-fit capitalize">
            {product.category}
          </span>

          <h1 className="text-3xl font-bold uppercase xl:text-5xl leading-tight">
            {product.title}
          </h1>

          <p className="text-gray-500 leading-relaxed text-sm md:text-base">
            {product.desc}
          </p>

          {/* Divider */}
          <hr className="border-red-100" />

          <Price
            price={product.price}
            id={product.id}
            name={product.title}
            img={product.img || "/temporary/p1.png"}
            options={product.options}
          />
        </div>
      </div>
    </div>
  );
};

export default SingleProductPage;