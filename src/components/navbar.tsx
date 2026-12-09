"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

export default function Navbar({
  isLoggedIn,
  isAdmin = false,
  logoutButton,
}: {
  isLoggedIn: boolean;
  isAdmin?: boolean;
  logoutButton?: React.ReactNode;
}) {
  const currentPath = usePathname();
  const router = useRouter();
  const [query, setQuery] = useState("");

  const activeClass =
    "rounded-[2px] bg-[#F0F0F0] px-3 py-2 text-[14px] font-semibold text-[#2874F0]";

  const inactiveClass =
    "rounded-[2px] px-3 py-2 text-[14px] font-normal text-[#333333] hover:bg-[#F0F0F0] hover:text-[#2874F0]";

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = query.trim();
    router.push(trimmed ? `/products?search=${encodeURIComponent(trimmed)}` : "/products");
  }

  return (
    <header className="sticky top-0 z-20 border-t-[3px] border-[#2874F0] border-b border-b-[#F5F5F5] bg-[#FFFFFF] shadow-[0_1px_4px_0_rgba(0,0,0,0.12)]">
      <nav className="mx-auto flex max-w-[1200px] flex-col gap-3 px-4 py-3 md:flex-row md:items-center md:justify-between md:gap-4">
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/"
            className="flex items-center gap-2 text-[22px] font-bold tracking-tight text-[#2874F0]"
          >
            <span>ShopSphere</span>
            <span className="rounded-[12px] bg-[#F0F0F0] px-2 py-0.5 text-[11px] font-medium text-[#E83F01]">
              Plus
            </span>
          </Link>
        </div>

        <form
          onSubmit={handleSearch}
          className="flex flex-1 items-center rounded-[12px] bg-[#F0F0F0] px-3 py-1.5 md:max-w-md"
        >
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search for Products, Brands and More"
            aria-label="Search products"
            className="w-full bg-transparent text-[16px] font-normal text-[#3D3D3D] placeholder-[#666666] outline-none"
          />
          <button
            type="submit"
            aria-label="Search"
            className="rounded-[2px] py-2 pl-3 pr-2 text-[13.33px] font-normal text-[#000000] hover:text-[#2874F0]"
          >
            Search
          </button>
        </form>

        <div className="flex flex-wrap items-center gap-1 md:justify-end">
          <Link href="/" className={currentPath === "/" ? activeClass : inactiveClass}>
            Home
          </Link>
          <Link
            href="/products"
            className={currentPath.startsWith("/products") ? activeClass : inactiveClass}
          >
            Products
          </Link>
          <Link
            href="/categories"
            className={currentPath === "/categories" ? activeClass : inactiveClass}
          >
            Categories
          </Link>
          <Link
            href="/cart"
            className={currentPath === "/cart" ? activeClass : inactiveClass}
          >
            Cart
          </Link>
          <Link
            href="/wishlist"
            className={currentPath === "/wishlist" ? activeClass : inactiveClass}
          >
            Wishlist
          </Link>
          <Link
            href="/contact"
            className={currentPath === "/contact" ? activeClass : inactiveClass}
          >
            Contact
          </Link>
          {isLoggedIn ? (
            <>
              <Link
                href="/orders"
                className={currentPath === "/orders" ? activeClass : inactiveClass}
              >
                My Orders
              </Link>
              {isAdmin && (
                <Link
                  href="/admin"
                  className={currentPath.startsWith("/admin") ? activeClass : inactiveClass}
                >
                  Admin Panel
                </Link>
              )}
              <Link
                href="/dashboard"
                className="ml-1 inline-flex h-[40px] items-center rounded-[2px] bg-[#2A55E5] px-4 text-[14px] font-normal text-[#FFFFFF] hover:bg-[#012FE2]"
              >
                Account
              </Link>
              {logoutButton}
            </>
          ) : (
            <>
              <Link
                href="/register"
                className={currentPath === "/register" ? activeClass : inactiveClass}
              >
                Register
              </Link>
              <Link
                href="/login"
                className="ml-1 inline-flex h-[40px] items-center rounded-[2px] bg-[#2A55E5] px-5 text-[16px] font-normal text-[#FFFFFF] hover:bg-[#012FE2]"
              >
                Login
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
