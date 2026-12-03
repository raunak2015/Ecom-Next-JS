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
        className="rounded-lg border border-blue-300 px-4 py-2 font-semibold text-blue-700 hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isLoading ? "Requesting..." : "Request Return"}
      </button>
      {message && <p className="mt-2 text-sm text-gray-600">{message}</p>}
    </div>
  );
}
