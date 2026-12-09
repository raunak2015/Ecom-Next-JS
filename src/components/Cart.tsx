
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
    <div className="mt-4">
      <button
        type="button"
        onClick={handleAddToCart}
        disabled={isOutOfStock}
        className="h-[44px] w-full rounded-[2px] bg-[#2A55E5] px-5 text-[16px] font-normal text-[#FFFFFF] hover:bg-[#012FE2] disabled:cursor-not-allowed disabled:bg-[#C2C2C2] disabled:text-[#FFFFFF]"
      >
        {isOutOfStock ? "Out of Stock" : added ? "Added to Cart ✓" : "Add to Cart"}
      </button>

      {added && (
        <p className="mt-2 rounded-[12px] bg-[#F0F0F0] p-3 text-[12px] font-medium text-[#2874F0]">
          {productName} added successfully!
        </p>
      )}
    </div>
  );
}
