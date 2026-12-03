"use client";

import { useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import useCartStore from "@/lib/cartStore";
import { checkoutSchema } from "@/lib/validation/checkout";

type CheckoutFields = {
  name: string;
  phone: string;
  address: string;
};

function subscribeToHydration(onStoreChange: () => void) {
  return (
    useCartStore.persist?.onFinishHydration(() => onStoreChange()) ?? (() => {})
  );
}

function getHydrationState() {
  return useCartStore.persist?.hasHydrated() ?? false;
}

export default function CheckoutForm() {
  const router = useRouter();
  const items = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);
  const hasHydrated = useSyncExternalStore(
    subscribeToHydration,
    getHydrationState,
    () => false
  );
  const [message, setMessage] = useState("");
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutFields>();

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  async function submitOrder(values: CheckoutFields) {
    setMessage("");

    const checkout = checkoutSchema.safeParse({
      ...values,
      items: items.map((item) => ({
        productId: item.productId,
        quantity: item.quantity,
      })),
    });

    if (!checkout.success) {
      for (const issue of checkout.error.issues) {
        const field = issue.path[0];

        if (field === "name" || field === "phone" || field === "address") {
          setError(field, { message: issue.message });
        } else {
          setMessage(issue.message);
        }
      }
      return;
    }

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(checkout.data),
      });
      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Could not place your order.");
        return;
      }

      clearCart();
      router.push("/orders");
    } catch {
      setMessage("Could not reach the store. Please try again.");
    }
  }

  if (!hasHydrated) {
    return <p className="p-6 text-gray-600">Loading checkout...</p>;
  }

  if (items.length === 0) {
    return (
      <main className="min-h-screen bg-gray-50 px-4 py-10">
        <div className="mx-auto max-w-3xl rounded-xl bg-white p-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900">Checkout</h1>
          <p className="mt-4 text-gray-600">Your cart is empty.</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10 sm:px-6">
      <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-2">
        <section className="rounded-xl border bg-white p-6">
          <h1 className="text-3xl font-bold text-gray-900">Checkout</h1>
          <p className="mt-2 text-gray-600">
            Cash on Delivery is the available payment method.
          </p>

          <form onSubmit={handleSubmit(submitOrder)} className="mt-6 space-y-4">
            <div>
              <label htmlFor="name" className="block font-medium text-gray-700">
                Customer name
              </label>
              <input
                id="name"
                {...register("name", { required: "Enter your name." })}
                className="mt-2 w-full rounded-lg border px-4 py-3"
              />
              {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>}
            </div>

            <div>
              <label htmlFor="phone" className="block font-medium text-gray-700">
                Phone number
              </label>
              <input
                id="phone"
                type="tel"
                {...register("phone", { required: "Enter your phone number." })}
                className="mt-2 w-full rounded-lg border px-4 py-3"
              />
              {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone.message}</p>}
            </div>

            <div>
              <label htmlFor="address" className="block font-medium text-gray-700">
                Delivery address
              </label>
              <textarea
                id="address"
                rows={4}
                {...register("address", { required: "Enter your delivery address." })}
                className="mt-2 w-full rounded-lg border px-4 py-3"
              />
              {errors.address && <p className="mt-1 text-sm text-red-600">{errors.address.message}</p>}
            </div>

            {message && <p className="text-sm text-red-600">{message}</p>}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white disabled:bg-blue-400"
            >
              {isSubmitting ? "Placing order..." : "Place COD Order"}
            </button>
          </form>
        </section>

        <section className="rounded-xl border bg-white p-6">
          <h2 className="text-xl font-bold text-gray-900">Order summary</h2>
          <div className="mt-4 space-y-3">
            {items.map((item) => (
              <div key={item.productId} className="flex justify-between gap-4 text-gray-700">
                <span>{item.productName} × {item.quantity}</span>
                <span>₹{(item.price * item.quantity).toLocaleString("en-IN")}</span>
              </div>
            ))}
          </div>
          <p className="mt-5 border-t pt-4 text-xl font-bold text-gray-900">
            Estimated total: ₹{total.toLocaleString("en-IN")}
          </p>
          <p className="mt-2 text-sm text-gray-500">
            The final amount is calculated again from current product prices when you place the order.
          </p>
        </section>
      </div>
    </main>
  );
}
