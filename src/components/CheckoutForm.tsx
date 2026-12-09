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
    return <p className="p-6 text-[#666666]">Loading checkout...</p>;
  }

  if (items.length === 0) {
    return (
      <main className="min-h-screen bg-[#FFFFFF] px-4 py-10">
        <div className="mx-auto max-w-[1200px] rounded-[16px] bg-[#F0F0F0] p-8 text-center shadow-[0_1px_4px_0_rgba(0,0,0,0.12)]">
          <h1 className="text-3xl font-bold text-[#212121]">Checkout</h1>
          <p className="mt-4 text-[#666666]">Your cart is empty.</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#FFFFFF] px-4 py-10 sm:px-6">
      <div className="mx-auto grid max-w-[1200px] gap-6 lg:grid-cols-2">
        <section className="rounded-[16px] border border-[#F5F5F5] bg-[#FFFFFF] p-6 shadow-[0_1px_4px_0_rgba(0,0,0,0.12)]">
          <h1 className="text-3xl font-bold text-[#212121]">Checkout</h1>
          <p className="mt-2 text-[16px] text-[#666666]">
            Cash on Delivery is the available payment method.
          </p>

          <form onSubmit={handleSubmit(submitOrder)} className="mt-6 space-y-4">
            <div>
              <label htmlFor="name" className="block text-[12px] font-medium text-[#666666]">
                Customer name
              </label>
              <input
                id="name"
                {...register("name", { required: "Enter your name." })}
                className="mt-2 w-full rounded-[2px] border border-[#F0F0F0] bg-[#FFFFFF] px-3 py-3 text-[16px] text-[#3D3D3D] outline-none focus:border-[#2874F0]"
              />
              {errors.name && <p className="mt-1 text-[12px] text-[#E83F01]">{errors.name.message}</p>}
            </div>

            <div>
              <label htmlFor="phone" className="block text-[12px] font-medium text-[#666666]">
                Phone number
              </label>
              <input
                id="phone"
                type="tel"
                {...register("phone", { required: "Enter your phone number." })}
                className="mt-2 w-full rounded-[2px] border border-[#F0F0F0] bg-[#FFFFFF] px-3 py-3 text-[16px] text-[#3D3D3D] outline-none focus:border-[#2874F0]"
              />
              {errors.phone && <p className="mt-1 text-[12px] text-[#E83F01]">{errors.phone.message}</p>}
            </div>

            <div>
              <label htmlFor="address" className="block text-[12px] font-medium text-[#666666]">
                Delivery address
              </label>
              <textarea
                id="address"
                rows={4}
                {...register("address", { required: "Enter your delivery address." })}
                className="mt-2 w-full rounded-[2px] border border-[#F0F0F0] bg-[#FFFFFF] px-3 py-3 text-[16px] text-[#3D3D3D] outline-none focus:border-[#2874F0]"
              />
              {errors.address && <p className="mt-1 text-[12px] text-[#E83F01]">{errors.address.message}</p>}
            </div>

            {message && <p className="text-[12px] text-[#E83F01]">{message}</p>}

            <button
              type="submit"
              disabled={isSubmitting}
              className="h-[50px] w-full rounded-[2px] bg-[#2A55E5] px-5 text-[18px] font-normal text-[#FFFFFF] hover:bg-[#012FE2] disabled:bg-[#C2C2C2]"
            >
              {isSubmitting ? "Placing order..." : "Place COD Order"}
            </button>
          </form>
        </section>

        <section className="rounded-[16px] border border-[#F5F5F5] bg-[#F0F0F0] p-6 shadow-[0_1px_4px_0_rgba(0,0,0,0.12)]">
          <h2 className="text-xl font-bold text-[#212121]">Order summary</h2>
          <div className="mt-4 space-y-3">
            {items.map((item) => (
              <div key={item.productId} className="flex justify-between gap-4 text-[#333333]">
                <span>{item.productName} × {item.quantity}</span>
                <span>₹{(item.price * item.quantity).toLocaleString("en-IN")}</span>
              </div>
            ))}
          </div>
          <p className="mt-5 border-t border-[#F5F5F5] pt-4 text-xl font-bold text-[#212121]">
            Estimated total: ₹{total.toLocaleString("en-IN")}
          </p>
          <p className="mt-2 text-[12px] text-[#666666]">
            The final amount is calculated again from current product prices when you place the order.
          </p>
        </section>
      </div>
    </main>
  );
}
