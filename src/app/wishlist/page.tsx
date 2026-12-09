"use client";

import Image from "next/image";
import Link from "next/link";
import { useSyncExternalStore } from "react";
import useCartStore from "@/lib/cartStore";
import useWishlistStore from "@/lib/wishlistStore";

function subscribeToHydration(onStoreChange: () => void) {
  return (
    useWishlistStore.persist?.onFinishHydration(() => onStoreChange()) ??
    (() => {})
  );
}

function getHydrationState() {
  return useWishlistStore.persist?.hasHydrated() ?? false;
}

export default function WishlistPage() {
  const items = useWishlistStore((state) => state.items);
  const removeFromWishlist = useWishlistStore(
    (state) => state.removeFromWishlist
  );
  const addToCart = useCartStore((state) => state.addToCart);
  const hasHydrated = useSyncExternalStore(
    subscribeToHydration,
    getHydrationState,
    () => false
  );

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-8 text-3xl font-bold text-gray-900">Wishlist</h1>

        {!hasHydrated ? (
          <p className="rounded-lg border bg-white p-5 text-gray-600">
            Loading your wishlist...
          </p>
        ) : items.length === 0 ? (
          <div className="rounded-xl border bg-white p-8 text-center">
            <p className="text-lg text-gray-600">Your wishlist is empty.</p>
            <Link
              href="/products"
              className="mt-5 inline-block rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {items.map((item) => (
              <article
                key={item.productId}
                className="flex flex-col gap-4 rounded-xl border bg-white p-5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-4">
                  {item.image && (
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-slate-100">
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
                    <Link
                      href={`/products/${item.productId}`}
                      className="text-lg font-semibold text-gray-900 hover:text-blue-600"
                    >
                      {item.productName}
                    </Link>
                    <p className="mt-1 text-gray-600">
                      ₹{item.price.toLocaleString("en-IN")}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-2 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => {
                      addToCart({
                        productId: item.productId,
                        productName: item.productName,
                        price: item.price,
                        image: item.image,
                      });
                      removeFromWishlist(item.productId);
                    }}
                    className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700"
                  >
                    Move to Cart
                  </button>
                  <button
                    type="button"
                    onClick={() => removeFromWishlist(item.productId)}
                    className="rounded-lg border border-red-300 px-4 py-2 font-semibold text-red-600 hover:bg-red-50"
                  >
                    Remove
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
