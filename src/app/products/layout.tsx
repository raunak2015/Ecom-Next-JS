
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
    <section className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6">
      <div className="mb-6">
        <p className="text-[12px] font-semibold uppercase tracking-widest text-[#2874F0]">
          ShopSphere collection
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#212121]">
          Our Products
        </h1>
        <p className="mt-2 text-[16px] text-[#666666]">
          Explore our latest collection.
        </p>
      </div>

      <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
        <aside className="w-full shrink-0 self-start rounded-[16px] border border-[#F5F5F5] bg-[#FFFFFF] p-5 shadow-[0_1px_4px_0_rgba(0,0,0,0.12)] lg:sticky lg:top-24 lg:w-64">
          <div className="mb-4">
            <h2 className="text-lg font-bold text-[#212121]">Browse & refine</h2>
            <p className="mt-1 text-[12px] text-[#666666]">Explore the collection</p>
          </div>

          <div className="border-t border-[#F5F5F5] pt-4">
            <h3 className="mb-3 text-[12px] font-semibold uppercase tracking-wider text-[#666666]">
              Categories
            </h3>
            <div className="space-y-1">
              {categories.map((category) => (
                <Link
                  key={category.name}
                  href={category.href}
                  className="group flex items-center justify-between rounded-[12px] px-3 py-2 text-[14px] font-normal text-[#333333] hover:bg-[#F0F0F0] hover:text-[#2874F0]"
                >
                  <span className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[#C2C2C2] group-hover:bg-[#2874F0]"
                    />
                    {category.name}
                  </span>
                  <span aria-hidden="true" className="text-[#666666] group-hover:text-[#2874F0]">
                    →
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-4 border-t border-[#F5F5F5] pt-4">
            <h3 className="mb-3 text-[12px] font-semibold uppercase tracking-wider text-[#666666]">
              Brands
            </h3>
            <div className="flex flex-wrap gap-2">
              {brands.map((brand) => (
                <Link
                  key={brand.name}
                  href={brand.href}
                  className="rounded-[12px] border border-[#F5F5F5] bg-[#F0F0F0] px-3 py-1.5 text-[12px] font-medium text-[#333333] hover:text-[#2874F0]"
                >
                  {brand.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-4 border-t border-[#F5F5F5] pt-4">
            <h3 className="mb-3 text-[12px] font-semibold uppercase tracking-wider text-[#666666]">
              Price guide
            </h3>
            <div className="space-y-2">
              {priceRanges.map((priceRange) => (
                <p
                  key={priceRange}
                  className="rounded-[12px] bg-[#F0F0F0] px-3 py-2 text-[12px] text-[#333333]"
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
