"use client";

import { useRouter } from "next/navigation";

export default function BackButton() {
  const router = useRouter();

  return (
    <button
      type="button"
      onClick={() => router.back()}
      className="mt-6 rounded-[2px] bg-[#2A55E5] px-4 py-2 font-normal text-[#FFFFFF] hover:bg-[#012FE2]"
    >
      Back to Previous Page
    </button>
  );
}
