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
    <main className="min-h-screen bg-[#FFFFFF] px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-[1200px]">
        <h1 className="mb-6 text-3xl font-bold text-[#212121]">Your Cart</h1>

        {!hasHydrated ? (
          <p className="rounded-[16px] border border-[#F5F5F5] bg-[#FFFFFF] p-5 text-[#666666] shadow-[0_1px_4px_0_rgba(0,0,0,0.12)]">
            Loading your cart...
          </p>
        ) : items.length === 0 ? (
          <div className="rounded-[16px] border border-[#F5F5F5] bg-[#F0F0F0] p-8 text-center shadow-[0_1px_4px_0_rgba(0,0,0,0.12)]">
            <p className="text-[18px] text-[#666666]">Your cart is empty.</p>
            <Link
              href="/products"
              className="mt-5 inline-flex h-[44px] items-center rounded-[2px] bg-[#2A55E5] px-6 text-[16px] font-normal text-[#FFFFFF] hover:bg-[#012FE2]"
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
                  className="flex flex-col gap-4 rounded-[16px] border border-[#F5F5F5] bg-[#FFFFFF] p-5 shadow-[0_1px_4px_0_rgba(0,0,0,0.12)] sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-start gap-4">
                    {item.image && (
                      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-[12px] bg-[#F0F0F0]">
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
                      <h2 className="text-lg font-semibold text-[#212121]">
                        {item.productName}
                      </h2>
                      <p className="mt-1 text-[16px] text-[#666666]">
                        Price: ₹{item.price.toLocaleString("en-IN")}
                      </p>
                      <div className="mt-2 flex items-center gap-2">
                        <span className="text-[14px] text-[#666666]">Quantity:</span>
                        <button
                          type="button"
                          onClick={() => decreaseQuantity(item.productId)}
                          aria-label={`Decrease ${item.productName} quantity`}
                          className="rounded-[2px] border border-[#F0F0F0] bg-[#F0F0F0] px-3 py-1 text-[#212121] hover:border-[#2874F0]"
                        >
                          -
                        </button>
                        <span className="px-2 font-medium text-[#212121]">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => increaseQuantity(item.productId)}
                          aria-label={`Increase ${item.productName} quantity`}
                          className="rounded-[2px] border border-[#F0F0F0] bg-[#F0F0F0] px-3 py-1 text-[#212121] hover:border-[#2874F0]"
                        >
                          +
                        </button>
                      </div>
                      <p className="mt-2 font-semibold text-[#212121]">
                        Subtotal: ₹
                        {(item.price * item.quantity).toLocaleString("en-IN")}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeFromCart(item.productId)}
                    className="rounded-[2px] border border-[#F5F5F5] bg-[#F0F0F0] px-4 py-2 text-[14px] font-medium text-[#E83F01] hover:bg-[#F5F5F5]"
                  >
                    Remove
                  </button>
                </article>
              ))}
            </div>

            <div className="mt-6 rounded-[16px] border border-[#F5F5F5] bg-[#FFFFFF] p-6 shadow-[0_1px_4px_0_rgba(0,0,0,0.12)]">
              <p className="text-xl font-bold text-[#212121]">
                Total: ₹{total.toLocaleString("en-IN")}
              </p>

              <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={clearCart}
                  className="h-[44px] rounded-[2px] bg-[#C2C2C2] px-5 text-[16px] font-normal text-[#FFFFFF] hover:bg-[#666666]"
                >
                  Clear Cart
                </button>
                <Link
                  href="/checkout"
                  className="inline-flex h-[44px] items-center justify-center rounded-[2px] bg-[#2A55E5] px-6 text-[16px] font-normal text-[#FFFFFF] hover:bg-[#012FE2]"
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
