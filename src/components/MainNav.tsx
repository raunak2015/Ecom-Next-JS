"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function MainNav() {
  const pathname = usePathname();

  const activeClass =
    "rounded-[2px] bg-[#2A55E5] px-4 py-2 font-medium text-[#FFFFFF]";
  const normalClass =
    "rounded-[2px] border border-[#F5F5F5] bg-[#FFFFFF] px-4 py-2 font-normal text-[#333333] hover:bg-[#F0F0F0] hover:text-[#2874F0]";

  return (
    <nav aria-label="Main navigation" className="mb-8 flex flex-wrap justify-center gap-2">
      <Link
        href="/"
        className={pathname === "/" ? activeClass : normalClass}
        aria-current={pathname === "/" ? "page" : undefined}
      >
        Home
      </Link>

      <Link
        href="/products"
        className={
          pathname === "/products" || pathname.startsWith("/products/")
            ? activeClass
            : normalClass
        }
        aria-current={
          pathname === "/products" || pathname.startsWith("/products/")
            ? "page"
            : undefined
        }
      >
        Products
      </Link>

      <Link
        href="/categories"
        className={
          pathname === "/categories" || pathname.startsWith("/categories/")
            ? activeClass
            : normalClass
        }
        aria-current={
          pathname === "/categories" || pathname.startsWith("/categories/")
            ? "page"
            : undefined
        }
      >
        Categories
      </Link>

      <Link
        href="/contact"
        className={
          pathname === "/contact" || pathname.startsWith("/contact/")
            ? activeClass
            : normalClass
        }
        aria-current={
          pathname === "/contact" || pathname.startsWith("/contact/")
            ? "page"
            : undefined
        }
      >
        Contact
      </Link>
    </nav>
  );
}
