"use client";

import React, { useEffect, useState } from "react";
import { useCart } from "@/context/CartContext";

type Props = {
  price: number;
  id: number;
  name: string;
  img: string;
  options?: { title: string; additionalPrice: number }[];
};

const Price = ({ price, id, name, img, options }: Props) => {
  const [total, setTotal] = useState(price);
  const [quantity, setQuantity] = useState(1);
  const [selected, setSelected] = useState(0);
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();

  useEffect(() => {
    setTotal(
      quantity * (options ? price + options[selected].additionalPrice : price)
    );
  }, [quantity, selected, options, price]);

  const handleAddToCart = () => {
    const unitPrice = options
      ? price + options[selected].additionalPrice
      : price;

    addItem({
      itemId: String(id),
      name,
      img,
      price: unitPrice,
      quantity,
      option: options ? options[selected].title : "",
    });

    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-2xl font-bold">${total.toFixed(2)}</h2>

      {/* OPTIONS */}
      {options && options.length > 0 && (
        <div className="flex gap-3 flex-wrap">
          {options.map((option, index) => (
            <button
              key={option.title}
              className="min-w-[6rem] p-2 ring-1 ring-red-400 rounded-md transition-all duration-200"
              style={{
                background: selected === index ? "rgb(239 68 68)" : "white",
                color: selected === index ? "white" : "rgb(239 68 68)",
              }}
              onClick={() => setSelected(index)}
            >
              {option.title}
              {option.additionalPrice > 0 && (
                <span className="text-xs ml-1 opacity-75">
                  (+${option.additionalPrice})
                </span>
              )}
            </button>
          ))}
        </div>
      )}

      {/* QUANTITY + ADD BUTTON */}
      <div className="flex gap-3 items-center">
        {/* Quantity Stepper */}
        <div className="flex items-center gap-3 ring-1 ring-red-400 rounded-md px-4 py-2.5 bg-white">
          <button
            onClick={() => setQuantity((prev) => (prev > 1 ? prev - 1 : 1))}
            className="font-bold text-lg leading-none text-red-500 hover:text-red-700 w-5 text-center"
          >
            −
          </button>
          <span className="w-6 text-center font-bold text-red-600 text-base">
            {quantity}
          </span>
          <button
            onClick={() => setQuantity((prev) => (prev < 9 ? prev + 1 : 9))}
            className="font-bold text-lg leading-none text-red-500 hover:text-red-700 w-5 text-center"
          >
            +
          </button>
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          className={`flex-1 py-2.5 px-6 rounded-md font-bold uppercase text-sm tracking-wider transition-all duration-300 ${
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

export default Price;