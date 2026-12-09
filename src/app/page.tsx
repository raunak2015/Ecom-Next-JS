import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#FFFFFF] px-4 py-6 sm:px-6">
      <div className="mx-auto max-w-[1200px]">
        <section className="rounded-[16px] border border-[#F5F5F5] bg-[#F0F0F0] px-6 py-12 shadow-[0_1px_4px_0_rgba(0,0,0,0.12)] sm:px-12 sm:py-16">
          <div className="max-w-2xl">
            <p className="inline-block rounded-[12px] bg-[#FFFFFF] px-3 py-1 text-[12px] font-semibold uppercase tracking-wider text-[#2874F0]">
              Your next favorite is here
            </p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-[#212121] sm:text-5xl">
              Welcome to ShopSphere
            </h1>
            <p className="mt-4 max-w-xl text-[18px] leading-[1.5] text-[#666666]">
              Discover everyday essentials, electronics, fashion, and home finds with fast delivery and simple checkout.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <Link
                href="/products"
                className="inline-flex h-[50px] items-center rounded-[2px] bg-[#2A55E5] px-6 text-[18px] font-normal text-[#FFFFFF] hover:bg-[#012FE2]"
              >
                Explore Products
              </Link>
              <Link
                href="/categories"
                className="inline-flex h-[50px] items-center rounded-[2px] border border-[#F5F5F5] bg-[#FFFFFF] px-6 text-[18px] font-normal text-[#2874F0] shadow-[0_1px_4px_0_rgba(0,0,0,0.12)] hover:bg-[#F5F5F5]"
              >
                Browse Categories
              </Link>
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-widest text-[#E83F01]">
                Shop your way
              </p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#212121] sm:text-3xl">
                A little something for everyone
              </h2>
            </div>
            <Link
              href="/categories"
              className="text-[16px] font-medium text-[#2874F0] hover:text-[#012FE2]"
            >
              View all categories <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <Link
              href="/products?category=electronics"
              className="rounded-[16px] border border-[#F5F5F5] bg-[#FFFFFF] p-6 shadow-[0_1px_4px_0_rgba(0,0,0,0.12)] hover:bg-[#F0F0F0]"
            >
              <span
                className="inline-flex h-12 w-12 items-center justify-center rounded-[12px] bg-[#F0F0F0] text-2xl"
                aria-hidden="true"
              >
                🎧
              </span>
              <h3 className="mt-4 text-xl font-bold text-[#212121]">Electronics</h3>
              <p className="mt-2 text-[16px] text-[#666666]">
                Find handy tech for your everyday life.
              </p>
            </Link>
            <Link
              href="/products?category=clothing"
              className="rounded-[16px] border border-[#F5F5F5] bg-[#FFFFFF] p-6 shadow-[0_1px_4px_0_rgba(0,0,0,0.12)] hover:bg-[#F0F0F0]"
            >
              <span
                className="inline-flex h-12 w-12 items-center justify-center rounded-[12px] bg-[#F0F0F0] text-2xl"
                aria-hidden="true"
              >
                👕
              </span>
              <h3 className="mt-4 text-xl font-bold text-[#212121]">Clothing</h3>
              <p className="mt-2 text-[16px] text-[#666666]">
                Explore comfortable styles for every day.
              </p>
            </Link>
            <Link
              href="/products?category=accessories"
              className="rounded-[16px] border border-[#F5F5F5] bg-[#FFFFFF] p-6 shadow-[0_1px_4px_0_rgba(0,0,0,0.12)] hover:bg-[#F0F0F0]"
            >
              <span
                className="inline-flex h-12 w-12 items-center justify-center rounded-[12px] bg-[#F0F0F0] text-2xl"
                aria-hidden="true"
              >
                👜
              </span>
              <h3 className="mt-4 text-xl font-bold text-[#212121]">Accessories</h3>
              <p className="mt-2 text-[16px] text-[#666666]">
                Complete your look with the little details.
              </p>
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
