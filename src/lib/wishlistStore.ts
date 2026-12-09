import { create } from "zustand";
import { persist } from "zustand/middleware";

type WishlistItem = {
  productId: string;
  productName: string;
  price: number;
  image?: string;
};

type WishlistStore = {
  items: WishlistItem[];
  addToWishlist: (product: WishlistItem) => void;
  removeFromWishlist: (productId: string) => void;
};

const useWishlistStore = create<WishlistStore>()(
  persist(
    (set) => ({
      items: [],

      addToWishlist: (product) =>
        set((state) => {
          const alreadySaved = state.items.some(
            (item) => item.productId === product.productId
          );

          if (alreadySaved) {
            return state;
          }

          return { items: [...state.items, product] };
        }),

      removeFromWishlist: (productId) =>
        set((state) => ({
          items: state.items.filter((item) => item.productId !== productId),
        })),
    }),
    {
      name: "shopsphere-wishlist",
    }
  )
);

export default useWishlistStore;
