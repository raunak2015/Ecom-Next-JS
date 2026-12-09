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
    <main className="min-h-screen bg-[#FFFFFF] px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-[1200px]">
        <h1 className="mb-6 text-3xl font-bold text-[#212121]">Wishlist</h1>

        {!hasHydrated ? (
          <p className="rounded-[16px] border border-[#F5F5F5] bg-[#FFFFFF] p-5 text-[#666666] shadow-[0_1px_4px_0_rgba(0,0,0,0.12)]">
            Loading your wishlist...
          </p>
        ) : items.length === 0 ? (
          <div className="rounded-[16px] border border-[#F5F5F5] bg-[#F0F0F0] p-8 text-center shadow-[0_1px_4px_0_rgba(0,0,0,0.12)]">
            <p className="text-[18px] text-[#666666]">Your wishlist is empty.</p>
            <Link
              href="/products"
              className="mt-5 inline-flex h-[44px] items-center rounded-[2px] bg-[#2A55E5] px-6 text-[16px] font-normal text-[#FFFFFF] hover:bg-[#012FE2]"
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {items.map((item) => (
              <article
                key={item.productId}
                className="flex flex-col gap-4 rounded-[16px] border border-[#F5F5F5] bg-[#FFFFFF] p-5 shadow-[0_1px_4px_0_rgba(0,0,0,0.12)] sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-4">
                  {item.image && (
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-[12px] bg-[#F0F0F0]">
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
                      className="text-lg font-semibold text-[#212121] hover:text-[#2874F0]"
                    >
                      {item.productName}
                    </Link>
                    <p className="mt-1 text-[16px] text-[#666666]">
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
                    className="h-[40px] rounded-[2px] bg-[#2A55E5] px-4 text-[16px] font-normal text-[#FFFFFF] hover:bg-[#012FE2]"
                  >
                    Move to Cart
                  </button>
                  <button
                    type="button"
                    onClick={() => removeFromWishlist(item.productId)}
                    className="h-[40px] rounded-[2px] bg-[#F0F0F0] px-4 text-[14px] font-medium text-[#E83F01] hover:bg-[#F5F5F5]"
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
