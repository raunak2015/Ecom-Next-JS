"use client";

import { useState } from "react";

type Props = {
  orderId: string;
};

export default function ReturnRequestButton({ orderId }: Props) {
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function requestReturn() {
    setIsLoading(true);
    setMessage("");

    try {
      const response = await fetch(`/api/orders/${orderId}/return`, {
        method: "POST",
      });
      const result = await response.json();

      if (!response.ok) {
        setMessage(result.message || "Could not request a return.");
        return;
      }

      setMessage("Return requested.");
      window.location.reload();
    } catch {
      setMessage("Could not connect to the store. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="mt-4">
      <button
        type="button"
        onClick={requestReturn}
        disabled={isLoading}
        className="h-[40px] rounded-[2px] border border-[#2874F0] bg-[#FFFFFF] px-4 text-[14px] font-medium text-[#2874F0] hover:bg-[#F0F0F0] disabled:cursor-not-allowed disabled:border-[#C2C2C2] disabled:text-[#C2C2C2]"
      >
        {isLoading ? "Requesting..." : "Request Return"}
      </button>
      {message && <p className="mt-2 text-[12px] text-[#666666]">{message}</p>}
    </div>
  );
}
