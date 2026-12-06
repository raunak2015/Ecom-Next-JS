import Link from "next/link";

export default function ContactPage() {
  return (
    <main className="min-h-screen px-8 py-12">
      <h1 className="text-3xl font-bold">Contact</h1>
      <p className="mt-4 text-gray-600">
        Contact ShopSphere customer support.
      </p>

      <Link
        href="/"
        className="mt-6 inline-block rounded-lg bg-black px-6 py-3 text-white"
      >
        Back to Home
      </Link>
    </main>
  );
}
