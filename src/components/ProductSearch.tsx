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
};

export default function ProductSearch({ products, initialCategory }: Props) {
  const [searchText, setSearchText] = useState("");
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
      <div className="mb-6 grid gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <label
            htmlFor="product-search"
            className="mb-2 block text-sm font-semibold text-slate-700"
          >
            Search products
          </label>
          <input
            id="product-search"
            type="search"
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
            placeholder="Search by product name"
            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-100"
          />
        </div>

        <div>
          <label
            htmlFor="product-category"
            className="mb-2 block text-sm font-semibold text-slate-700"
          >
            Category
          </label>
          <select
            id="product-category"
            value={selectedCategory}
            onChange={(event) => setSelectedCategory(event.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-100"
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
            className="mb-2 block text-sm font-semibold text-slate-700"
          >
            Sort Products
          </label>
          <select
            id="product-sort"
            value={sortOption}
            onChange={(event) => setSortOption(event.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-100"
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
        <p className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-slate-600 shadow-sm">
          No products are available right now.
        </p>
      ) : matchingProducts.length === 0 ? (
        <p className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-slate-600 shadow-sm">
          No products found.
        </p>
      ) : (
        <>
          <div className="mb-4 flex items-center justify-between text-sm text-slate-500">
            <p>
              Showing <span className="font-semibold text-slate-700">{sortedProducts.length}</span>{" "}
              {sortedProducts.length === 1 ? "product" : "products"}
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {sortedProducts.map((product) => (
            <article
              key={product.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <Link
                href={`/products/${product.id}`}
                className="relative flex h-48 items-center justify-center overflow-hidden bg-gradient-to-br from-blue-50 via-slate-100 to-indigo-100"
              >
                {product.image ? (
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    unoptimized
                    className="object-cover transition duration-300 hover:scale-105"
                  />
                ) : (
                  <span className="flex h-20 w-20 items-center justify-center rounded-2xl bg-white/80 text-3xl font-bold text-blue-700 shadow-sm">
                    {product.name.slice(0, 1).toUpperCase()}
                  </span>
                )}
              </Link>

              <div className="flex flex-1 flex-col p-5">
                <p className="w-fit rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                  {product.category}
                </p>

                <h2 className="mt-3 text-xl font-bold text-slate-900">
                  <Link
                    href={`/products/${product.id}`}
                    className="hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                  >
                    {product.name}
                  </Link>
                </h2>

                <p className="mt-2 line-clamp-3 min-h-[4.5rem] text-sm leading-6 text-slate-600">
                  {product.description}
                </p>

                <div className="mt-4 flex items-center justify-between gap-3">
                  <span className="text-xl font-bold text-slate-900">
                    ₹{product.price.toLocaleString("en-IN")}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                      product.stock > 0
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-red-50 text-red-700"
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
                    className="mt-3 w-full rounded-xl border border-pink-200 px-5 py-2.5 font-semibold text-pink-700 hover:bg-pink-50"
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
