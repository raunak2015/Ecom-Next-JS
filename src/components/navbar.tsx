"use client"
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar({ isLoggedIn }: { isLoggedIn: boolean }) {
    const currentPath = usePathname();

    const activeClass = "rounded-lg bg-blue-50 px-3 py-2 font-semibold text-blue-700";

    const inactiveClass = "rounded-lg px-3 py-2 text-slate-600 transition hover:bg-slate-100 hover:text-blue-700";

    return (
        <nav className="sticky top-0 z-10 border-b border-slate-200 bg-white/95 px-4 py-4 shadow-sm backdrop-blur sm:px-6 lg:px-8">
            <div className="mx-auto flex max-w-7xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <Link href="/" className="text-2xl font-bold tracking-tight text-blue-700">
                    ShopSphere
                </Link>

                <div className="flex flex-wrap gap-1 text-sm font-medium sm:justify-end">
                    <Link href="/" className={currentPath === "/" ? activeClass : inactiveClass}>Home</Link>
                    <Link href="/products" className={currentPath.startsWith("/products") ? activeClass : inactiveClass}>Products</Link>
                    <Link href="/categories" className={currentPath === "/categories" ? activeClass : inactiveClass}>Categories</Link>
                    <Link href="/contact" className={currentPath === "/contact" ? activeClass : inactiveClass}>Contact</Link>
                    <Link href="/cart" className={currentPath === "/cart" ? activeClass : inactiveClass}>Cart</Link>
                    <Link href="/wishlist" className={currentPath === "/wishlist" ? activeClass : inactiveClass}>Wishlist</Link>
                    {isLoggedIn ? (
                        <Link href="/orders" className={currentPath === "/orders" ? activeClass : inactiveClass}>My Orders</Link>
                    ) : (
                        <>
                            <Link href="/login" className={currentPath === "/login" ? activeClass : inactiveClass}>Login</Link>
                            <Link href="/register" className={currentPath === "/register" ? activeClass : inactiveClass}>Register</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
}
