"use client";

import { useState } from "react";

type Props = {
  productId: string;
};

export default function ReviewForm({ productId }: Props) {
  const [rating, setRating] = useState("5");
  const [text, setText] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function submitReview(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsLoading(true);
    setMessage("");

    try {
      const response = await fetch(`/api/products/${productId}/reviews`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rating: Number(rating), text }),
      });
      const result = await response.json();

      if (!response.ok) {
        setMessage(result.message || "Could not save your review.");
        return;
      }

      window.location.reload();
    } catch {
      setMessage("Could not connect to the store. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form onSubmit={submitReview} className="mt-5 space-y-4">
      <label className="block text-[12px] font-medium text-[#666666]">
        Rating
        <select
          value={rating}
          onChange={(event) => setRating(event.target.value)}
          className="mt-1 block w-full rounded-[2px] border border-[#F0F0F0] bg-[#FFFFFF] p-3 text-[16px] text-[#3D3D3D] outline-none focus:border-[#2874F0]"
        >
          <option value="5">5 - Excellent</option>
          <option value="4">4 - Good</option>
          <option value="3">3 - Average</option>
          <option value="2">2 - Poor</option>
          <option value="1">1 - Very poor</option>
        </select>
      </label>

      <label className="block text-[12px] font-medium text-[#666666]">
        Your review
        <textarea
          value={text}
          onChange={(event) => setText(event.target.value)}
          maxLength={1000}
          required
          rows={4}
          className="mt-1 block w-full rounded-[2px] border border-[#F0F0F0] bg-[#FFFFFF] p-3 text-[16px] text-[#3D3D3D] outline-none focus:border-[#2874F0]"
        />
      </label>

      <button
        type="submit"
        disabled={isLoading}
        className="h-[40px] rounded-[2px] bg-[#2A55E5] px-5 text-[16px] font-normal text-[#FFFFFF] hover:bg-[#012FE2] disabled:bg-[#C2C2C2]"
      >
        {isLoading ? "Saving..." : "Submit Review"}
      </button>
      {message && <p className="text-[12px] text-[#E83F01]">{message}</p>}
    </form>
  );
}
