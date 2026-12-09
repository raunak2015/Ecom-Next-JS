"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import AddToCart from "@/components/Cart";
import useWishlistStore from "@/lib/wishlistStore";

export type ProductItem = {
  id: string;
  name: string;
  price: number;
  category: string;
  description: string;
  image?: string;
  stock: number;
};

type Props = {
  products: ProductItem[];
  initialCategory: string;
  initialSearch?: string;
};

export default function ProductSearch({
  products,
  initialCategory,
  initialSearch = "",
}: Props) {
  const [searchText, setSearchText] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [sortOption, setSortOption] = useState("default");
  const wishlistItems = useWishlistStore((state) => state.items);
  const addToWishlist = useWishlistStore((state) => state.addToWishlist);
  const removeFromWishlist = useWishlistStore(
    (state) => state.removeFromWishlist
  );

  const categories = Array.from(
    new Set(products.map((product) => product.category).filter(Boolean))
  );

  const matchingProducts = products.filter((product) => {
    const matchesName = product.name
      .toLowerCase()
      .includes(searchText.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" ||
      product.category.toLowerCase() === selectedCategory.toLowerCase();

    return matchesName && matchesCategory;
  });

  const sortedProducts = [...matchingProducts].sort((first, second) => {
    if (sortOption === "price-low-high") {
      return first.price - second.price;
    }

    if (sortOption === "price-high-low") {
      return second.price - first.price;
    }

    if (sortOption === "name-a-z") {
      return first.name.localeCompare(second.name);
    }

    if (sortOption === "name-z-a") {
      return second.name.localeCompare(first.name);
    }

    return 0;
  });

  return (
    <>
      <div className="mb-6 grid gap-4 rounded-[16px] border border-[#F5F5F5] bg-[#FFFFFF] p-4 shadow-[0_1px_4px_0_rgba(0,0,0,0.12)] sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <label
            htmlFor="product-search"
            className="mb-2 block text-[12px] font-semibold text-[#666666]"
          >
            Search products
          </label>
          <input
            id="product-search"
            type="search"
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
            placeholder="Search by product name"
            className="w-full rounded-[2px] border border-[#F0F0F0] bg-[#FFFFFF] px-3 py-2.5 text-[16px] text-[#3D3D3D] placeholder-[#666666] outline-none focus:border-[#2874F0]"
          />
        </div>

        <div>
          <label
            htmlFor="product-category"
            className="mb-2 block text-[12px] font-semibold text-[#666666]"
          >
            Category
          </label>
          <select
            id="product-category"
            value={selectedCategory}
            onChange={(event) => setSelectedCategory(event.target.value)}
            className="w-full rounded-[2px] border border-[#F0F0F0] bg-[#FFFFFF] px-3 py-2.5 text-[16px] text-[#3D3D3D] outline-none focus:border-[#2874F0]"
          >
            <option value="all">All categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="product-sort"
            className="mb-2 block text-[12px] font-semibold text-[#666666]"
          >
            Sort Products
          </label>
          <select
            id="product-sort"
            value={sortOption}
            onChange={(event) => setSortOption(event.target.value)}
            className="w-full rounded-[2px] border border-[#F0F0F0] bg-[#FFFFFF] px-3 py-2.5 text-[16px] text-[#3D3D3D] outline-none focus:border-[#2874F0]"
          >
            <option value="default">Default</option>
            <option value="price-low-high">Price: Low to High</option>
            <option value="price-high-low">Price: High to Low</option>
            <option value="name-a-z">Name: A to Z</option>
            <option value="name-z-a">Name: Z to A</option>
          </select>
        </div>
      </div>

      {products.length === 0 ? (
        <p className="rounded-[16px] border border-[#F5F5F5] bg-[#FFFFFF] p-8 text-center text-[#666666] shadow-[0_1px_4px_0_rgba(0,0,0,0.12)]">
          No products are available right now.
        </p>
      ) : matchingProducts.length === 0 ? (
        <p className="rounded-[16px] border border-[#F5F5F5] bg-[#FFFFFF] p-8 text-center text-[#666666] shadow-[0_1px_4px_0_rgba(0,0,0,0.12)]">
          No products found.
        </p>
      ) : (
        <>
          <div className="mb-4 flex items-center justify-between text-[12px] text-[#666666]">
            <p>
              Showing <span className="font-semibold text-[#212121]">{sortedProducts.length}</span>{" "}
              {sortedProducts.length === 1 ? "product" : "products"}
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sortedProducts.map((product) => (
            <article
              key={product.id}
              className="flex flex-col overflow-hidden rounded-[16px] border border-[#F5F5F5] bg-[#FFFFFF] shadow-[0_1px_4px_0_rgba(0,0,0,0.12)] hover:shadow-md"
            >
              <Link
                href={`/products/${product.id}`}
                className="relative flex h-48 items-center justify-center overflow-hidden bg-[#F0F0F0]"
              >
                {product.image ? (
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    unoptimized
                    className="object-cover transition duration-150 hover:scale-105"
                  />
                ) : (
                  <span className="flex h-20 w-20 items-center justify-center rounded-[16px] bg-[#FFFFFF] text-3xl font-bold text-[#2874F0] shadow-[0_1px_4px_0_rgba(0,0,0,0.12)]">
                    {product.name.slice(0, 1).toUpperCase()}
                  </span>
                )}
              </Link>

              <div className="flex flex-1 flex-col p-4">
                <p className="w-fit rounded-[12px] bg-[#F0F0F0] px-3 py-1 text-[12px] font-medium text-[#2874F0]">
                  {product.category}
                </p>

                <h2 className="mt-3 text-[18px] font-semibold text-[#212121]">
                  <Link
                    href={`/products/${product.id}`}
                    className="hover:text-[#2874F0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2874F0]"
                  >
                    {product.name}
                  </Link>
                </h2>

                <p className="mt-2 line-clamp-3 min-h-[4.5rem] text-[14px] leading-6 text-[#666666]">
                  {product.description}
                </p>

                <div className="mt-4 flex items-center justify-between gap-2">
                  <span className="text-xl font-bold text-[#212121]">
                    ₹{product.price.toLocaleString("en-IN")}
                  </span>
                  <span
                    className={`rounded-[12px] px-2.5 py-1 text-[12px] font-semibold ${
                      product.stock > 0
                        ? "bg-[#F0F0F0] text-[#2874F0]"
                        : "bg-[#F0F0F0] text-[#E83F01]"
                    }`}
                  >
                    {product.stock > 0 ? "In Stock" : "Out of Stock"}
                  </span>
                </div>

                <div className="mt-auto pt-4">
                  <AddToCart
                    productId={product.id}
                    productName={product.name}
                    price={product.price}
                    image={product.image}
                    stock={product.stock}
                  />
                  <button
                    type="button"
                    aria-label={`${
                      wishlistItems.some((item) => item.productId === product.id)
                        ? "Remove"
                        : "Add"
                    } ${product.name} ${wishlistItems.some((item) => item.productId === product.id) ? "from" : "to"} wishlist`}
                    onClick={() => {
                      const isSaved = wishlistItems.some(
                        (item) => item.productId === product.id
                      );

                      if (isSaved) {
                        removeFromWishlist(product.id);
                      } else {
                        addToWishlist({
                          productId: product.id,
                          productName: product.name,
                          price: product.price,
                          image: product.image,
                        });
                      }
                    }}
                    className="mt-2 w-full rounded-[2px] border border-[#F5F5F5] bg-[#F0F0F0] px-4 py-2.5 text-[14px] font-medium text-[#333333] hover:text-[#E83F01]"
                  >
                    {wishlistItems.some((item) => item.productId === product.id)
                      ? "♥ Saved to Wishlist"
                      : "♡ Add to Wishlist"}
                  </button>
                </div>
              </div>
            </article>
          ))}
          </div>
        </>
      )}
    </>
  );
}
