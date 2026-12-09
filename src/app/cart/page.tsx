"use client";

import Image from "next/image";
import Link from "next/link";
import { useSyncExternalStore } from "react";
import useCartStore from "@/lib/cartStore";

function subscribeToHydration(onStoreChange: () => void) {
  return (
    useCartStore.persist?.onFinishHydration(() => onStoreChange()) ?? (() => {})
  );
}

function getHydrationState() {
  return useCartStore.persist?.hasHydrated() ?? false;
}

export default function CartPage() {
  const items = useCartStore((state) => state.items);
  const increaseQuantity = useCartStore((state) => state.increaseQuantity);
  const decreaseQuantity = useCartStore((state) => state.decreaseQuantity);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const clearCart = useCartStore((state) => state.clearCart);
  const hasHydrated = useSyncExternalStore(
    subscribeToHydration,
    getHydrationState,
    () => false
  );

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-8 text-3xl font-bold text-gray-900">Your Cart</h1>

        {!hasHydrated ? (
          <p className="rounded-lg border bg-white p-5 text-gray-600">
            Loading your cart...
          </p>
        ) : items.length === 0 ? (
          <div className="rounded-xl border bg-white p-8 text-center">
            <p className="text-lg text-gray-600">Your cart is empty.</p>
            <Link
              href="/products"
              className="mt-5 inline-block rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <>
            <div className="space-y-4">
              {items.map((item) => (
                <article
                  key={item.productId}
                  className="flex flex-col gap-4 rounded-xl border bg-white p-5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-start gap-4">
                    {item.image && (
                      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-slate-100">
                        <Image
                          src={item.image}
                          alt={item.productName}
                          fill
                          unoptimized
                          className="object-cover"
                        />
                      </div>
                    )}
                    <div>
                      <h2 className="text-lg font-semibold text-gray-900">
                        {item.productName}
                      </h2>
                      <p className="mt-1 text-gray-600">
                        Price: ₹{item.price.toLocaleString("en-IN")}
                      </p>
                      <div className="mt-2 flex items-center gap-3">
                        <span className="text-gray-600">Quantity:</span>
                        <button
                          type="button"
                          onClick={() => decreaseQuantity(item.productId)}
                          aria-label={`Decrease ${item.productName} quantity`}
                          className="rounded border px-3 py-1 text-gray-700 hover:bg-gray-100"
                        >
                          -
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => increaseQuantity(item.productId)}
                          aria-label={`Increase ${item.productName} quantity`}
                          className="rounded border px-3 py-1 text-gray-700 hover:bg-gray-100"
                        >
                          +
                        </button>
                      </div>
                      <p className="mt-1 font-medium text-gray-900">
                        Subtotal: ₹
                        {(item.price * item.quantity).toLocaleString("en-IN")}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeFromCart(item.productId)}
                    className="rounded-lg border border-red-300 px-4 py-2 font-semibold text-red-600 hover:bg-red-50"
                  >
                    Remove
                  </button>
                </article>
              ))}
            </div>

            <div className="mt-6 rounded-xl border bg-white p-5">
              <p className="text-xl font-bold text-gray-900">
                Total: ₹{total.toLocaleString("en-IN")}
              </p>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={clearCart}
                  className="rounded-lg border border-gray-300 px-5 py-3 font-semibold text-gray-700 hover:bg-gray-50"
                >
                  Clear Cart
                </button>
                <Link
                  href="/checkout"
                  className="rounded-lg bg-blue-600 px-5 py-3 text-center font-semibold text-white hover:bg-blue-700"
                >
                  Checkout
                </Link>
              </div>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
