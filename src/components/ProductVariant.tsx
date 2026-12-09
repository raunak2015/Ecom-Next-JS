"use client";

import { useState } from "react";

type Props = {
  variants: string[];
};

export default function Size({ variants }: Props) {
  const [select, setSelect] = useState("Medium");

  const sizes = ["Small", "Medium", "Large", "XL"];

  return (
    <div className="mt-3">
      <div className="flex items-center justify-between mb-3">
        <p className="text-[12px] font-medium text-[#666666]">
          Choose your size
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {sizes.map((size) => (
          <button
            key={size}
            type="button"
            onClick={() => setSelect(size)}
            className={`min-w-14 px-5 py-2.5 rounded-[2px] border text-[14px] font-medium transition duration-150
              ${
                select === size
                  ? "bg-[#2A55E5] text-[#FFFFFF] border-[#2A55E5]"
                  : "bg-[#FFFFFF] text-[#333333] border-[#F0F0F0] hover:border-[#2874F0] hover:text-[#2874F0]"
              }`}
          >
            {size}
          </button>
        ))}
      </div>

      <p className="text-[12px] text-[#666666] mt-3">
        Select your preferred size before adding to cart
      </p>
    </div>
  );
}
