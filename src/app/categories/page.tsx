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
    <main className="min-h-screen bg-slate-50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="rounded-2xl bg-white px-6 py-10 text-center shadow-sm sm:px-10">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
            Shop by category
          </p>
          <h1 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
            Find what you are looking for
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-slate-600">
            Browse our collections and discover something you will love.
          </p>
        </div>

        <section
          aria-label="Product categories"
          className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {categories.map((category) => (
            <Link
              key={category.name}
              href={category.href}
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <span
                aria-hidden="true"
                className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-3xl"
              >
                {category.icon}
              </span>
              <h2 className="mt-5 text-xl font-bold text-slate-900">
                {category.name}
              </h2>
              <p className="mt-2 text-slate-600">{category.description}</p>
              <span className="mt-5 inline-block font-semibold text-blue-600 group-hover:text-blue-700">
                Browse products <span aria-hidden="true">→</span>
              </span>
            </Link>
          ))}
        </section>
      </div>
    </main>
  );
}
