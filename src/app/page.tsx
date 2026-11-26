import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 px-6 py-16 text-white shadow-xl sm:px-12 sm:py-24">
          <div className="relative z-[1] max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-100">
              Your next favorite is here
            </p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-6xl">
              Welcome to ShopSphere
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-blue-50">
              Discover everyday essentials and thoughtful finds, all in one place.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/products"
                className="rounded-xl bg-white px-6 py-3 font-semibold text-blue-700 shadow-sm hover:bg-blue-50"
              >
                Explore Products
              </Link>
              <Link
                href="/categories"
                className="rounded-xl border border-white/40 px-6 py-3 font-semibold text-white hover:bg-white/10"
              >
                Browse Categories
              </Link>
            </div>
          </div>
          <div aria-hidden="true" className="absolute -right-12 -top-20 h-72 w-72 rounded-full bg-white/10 sm:right-8 sm:top-8 sm:h-96 sm:w-96" />
          <div aria-hidden="true" className="absolute -bottom-32 right-20 h-64 w-64 rounded-full border-[40px] border-white/10 sm:right-48" />
        </section>

        <section className="py-14 sm:py-16">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-blue-700">
                Shop your way
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
                A little something for everyone
              </h2>
            </div>
            <Link href="/categories" className="font-semibold text-blue-700 hover:text-blue-800">
              View all categories <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="mt-7 grid gap-5 sm:grid-cols-3">
            <Link href="/products?category=electronics" className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:-translate-y-1 hover:shadow-md">
              <span className="text-3xl" aria-hidden="true">🎧</span>
              <h3 className="mt-4 text-xl font-bold text-slate-900">Electronics</h3>
              <p className="mt-2 text-slate-600">Find handy tech for your everyday life.</p>
            </Link>
            <Link href="/products?category=clothing" className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:-translate-y-1 hover:shadow-md">
              <span className="text-3xl" aria-hidden="true">👕</span>
              <h3 className="mt-4 text-xl font-bold text-slate-900">Clothing</h3>
              <p className="mt-2 text-slate-600">Explore comfortable styles for every day.</p>
            </Link>
            <Link href="/products?category=accessories" className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:-translate-y-1 hover:shadow-md">
              <span className="text-3xl" aria-hidden="true">👜</span>
              <h3 className="mt-4 text-xl font-bold text-slate-900">Accessories</h3>
              <p className="mt-2 text-slate-600">Complete your look with the little details.</p>
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
