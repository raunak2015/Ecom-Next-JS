
import Link from "next/link";

export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const categoryNames = [
    "Electronics",
    "Clothing",
    "Accessories",
    "Home & Kitchen",
    "Books",
    "Sports & Outdoors",
  ];
  const categories = [
    { name: "All Categories", href: "/products" },
    ...categoryNames.map((name) => ({
      name,
      href: `/products?category=${encodeURIComponent(name)}`,
    })),
  ];

  const brands = [
    { name: "Apple", href: "/products?brand=apple" },
    { name: "Samsung", href: "/products?brand=samsung" },
    { name: "Sony", href: "/products?brand=sony" },
  ];

  const priceRanges = ["Under ₹1,000", "₹1,000 - ₹5,000", "Above ₹5,000"];

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-7">
        <p className="text-sm font-semibold uppercase tracking-widest text-blue-700">
          ShopSphere collection
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
          Our Products
        </h1>
        <p className="mt-2 text-slate-600">
          Explore our latest collection.
        </p>
      </div>

      <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
        <aside className="w-full shrink-0 self-start rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:sticky lg:top-24 lg:w-64">
          <div className="mb-5">
            <h2 className="text-lg font-bold text-slate-900">Browse & refine</h2>
            <p className="mt-1 text-sm text-slate-500">Explore the collection</p>
          </div>

          <div className="border-t border-slate-100 pt-5">
            <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">
              Categories
            </h3>
            <div className="space-y-1">
              {categories.map((category) => (
                <Link
                  key={category.name}
                  href={category.href}
                  className="group flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-blue-50 hover:text-blue-700"
                >
                  <span className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-slate-300 group-hover:bg-blue-600"
                    />
                    {category.name}
                  </span>
                  <span aria-hidden="true" className="text-slate-400 group-hover:text-blue-500">
                    →
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-5 border-t border-slate-100 pt-5">
            <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">
              Brands
            </h3>
            <div className="flex flex-wrap gap-2">
              {brands.map((brand) => (
                <Link
                  key={brand.name}
                  href={brand.href}
                  className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                >
                  {brand.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-5 border-t border-slate-100 pt-5">
            <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">
              Price guide
            </h3>
            <div className="space-y-2">
              {priceRanges.map((priceRange) => (
                <p
                  key={priceRange}
                  className="rounded-lg bg-slate-50 px-3 py-2 text-sm text-slate-600"
                >
                  {priceRange}
                </p>
              ))}
            </div>
          </div>
        </aside>

        <main className="min-w-0 flex-1">
          {children}
        </main>
      </div>
    </section>
  );
}
