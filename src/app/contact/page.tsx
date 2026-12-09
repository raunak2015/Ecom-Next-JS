import Link from "next/link";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#FFFFFF] px-4 py-12 sm:px-6">
      <div className="mx-auto max-w-[1200px]">
        <div className="rounded-[16px] border border-[#F5F5F5] bg-[#FFFFFF] p-8 shadow-[0_1px_4px_0_rgba(0,0,0,0.12)]">
          <p className="text-[12px] font-semibold uppercase tracking-widest text-[#2874F0]">
            Help & Support
          </p>
          <h1 className="mt-2 text-3xl font-bold text-[#212121]">Contact</h1>
          <p className="mt-3 text-[16px] text-[#666666]">
            Contact ShopSphere customer support for help with orders, delivery, or returns.
          </p>

          <Link
            href="/"
            className="mt-6 inline-flex h-[44px] items-center rounded-[2px] bg-[#2A55E5] px-6 text-[16px] font-normal text-[#FFFFFF] hover:bg-[#012FE2]"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
