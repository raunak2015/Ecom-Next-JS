import Link from "next/link";

export default function CategoriesPage() {
  const categories = [
    {
      name: "Electronics",
      description: "Explore useful tech and everyday devices.",
      icon: "🎧",
      href: "/products?category=electronics",
    },
    {
      name: "Clothing",
      description: "Find comfortable styles for every day.",
      icon: "👕",
      href: "/products?category=clothing",
    },
    {
      name: "Accessories",
      description: "Add the finishing touches to your look.",
      icon: "👜",
      href: "/products?category=accessories",
    },
    {
      name: "Home & Kitchen",
      description: "Make everyday routines a little more enjoyable.",
      icon: "☕",
      href: "/products?category=home%20%26%20kitchen",
    },
    {
      name: "Books",
      description: "Find your next great read or useful guide.",
      icon: "📚",
      href: "/products?category=books",
    },
    {
      name: "Sports & Outdoors",
      description: "Gear up for movement, training, and fresh air.",
      icon: "🏃",
      href: "/products?category=sports%20%26%20outdoors",
    },
  ];

  return (
    <main className="min-h-screen bg-[#FFFFFF] px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-[1200px]">
        <div className="rounded-[16px] bg-[#F0F0F0] px-6 py-10 text-center shadow-[0_1px_4px_0_rgba(0,0,0,0.12)] sm:px-10">
          <p className="text-[12px] font-semibold uppercase tracking-widest text-[#2874F0]">
            Shop by category
          </p>
          <h1 className="mt-3 text-3xl font-bold text-[#212121] sm:text-4xl">
            Find what you are looking for
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-[18px] text-[#666666]">
            Browse our collections and discover something you will love.
          </p>
        </div>

        <section
          aria-label="Product categories"
          className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {categories.map((category) => (
            <Link
              key={category.name}
              href={category.href}
              className="group rounded-[16px] border border-[#F5F5F5] bg-[#FFFFFF] p-6 shadow-[0_1px_4px_0_rgba(0,0,0,0.12)] hover:bg-[#F0F0F0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2874F0]"
            >
              <span
                aria-hidden="true"
                className="flex h-14 w-14 items-center justify-center rounded-[12px] bg-[#F0F0F0] text-3xl"
              >
                {category.icon}
              </span>
              <h2 className="mt-4 text-xl font-bold text-[#212121]">
                {category.name}
              </h2>
              <p className="mt-2 text-[16px] text-[#666666]">{category.description}</p>
              <span className="mt-4 inline-block text-[16px] font-medium text-[#2874F0] group-hover:text-[#012FE2]">
                Browse products <span aria-hidden="true">→</span>
              </span>
            </Link>
          ))}
        </section>
      </div>
    </main>
  );
}
