
"use client";

import { useState } from "react";
import useCartStore from "@/lib/cartStore";

type Props = {
  productId: string;
  productName: string;
  price: number;
  image?: string;
  stock: number;
};

export default function AddToCart({
  productId,
  productName,
  price,
  image,
  stock,
}: Props) {
  const [added, setAdded] = useState(false);
  const addToCart = useCartStore((state) => state.addToCart);

  function handleAddToCart() {
    if (stock <= 0) {
      return;
    }

    addToCart({ productId, productName, price, image });
    setAdded(true);
  }

  const isOutOfStock = stock <= 0;

  return (
    <div className="mt-5">
      <button
        type="button"
        onClick={handleAddToCart}
        disabled={isOutOfStock}
        className="w-full rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-600"
      >
        {isOutOfStock ? "Out of Stock" : added ? "Added to Cart ✓" : "Add to Cart"}
      </button>

      {added && (
        <p className="mt-3 rounded-lg bg-green-50 p-3 text-sm text-green-700">
          {productName} added successfully!
        </p>
      )}
    </div>
  );
}
