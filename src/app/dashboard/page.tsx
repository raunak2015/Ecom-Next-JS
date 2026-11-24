import { redirect } from "next/navigation";
import { auth, signOut } from "@/lib/auth";
import Link from "next/link";

async function logout() {
  "use server";

  await signOut({ redirectTo: "/login" });
}

export default async function DashboardPage() {
  const session = await auth();

  if (!session) {
    redirect("/login");
  }

  const welcomeMessage = session.user?.name
    ? `Welcome back, ${session.user.name}!`
    : "Welcome back!";

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 text-slate-900 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 rounded-2xl bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
              ShopSphere
            </p>
            <h1 className="mt-2 text-3xl font-bold sm:text-4xl">Dashboard</h1>
            <p className="mt-2 text-slate-600">{welcomeMessage}</p>
          </div>

          <form action={logout}>
            <button
              type="submit"
              className="w-full rounded-lg bg-slate-900 px-5 py-3 font-semibold text-white transition hover:bg-slate-700 sm:w-auto"
            >
              Logout
            </button>
          </form>
        </div>

        <section className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold">Your account</h2>
            <p className="mt-2 text-slate-600">
              You are signed in and ready to shop.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold">Your orders</h2>
            <p className="mt-2 text-slate-600">
              Review your order history and delivery status.
            </p>
            <Link href="/orders" className="mt-4 inline-block font-semibold text-blue-600 hover:underline">
              View My Orders
            </Link>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:col-span-2 lg:col-span-1">
            {session.user?.role === "admin" ? (
              <>
                <h2 className="text-lg font-semibold">Store administration</h2>
                <p className="mt-2 text-slate-600">Manage products, orders, and store information.</p>
                <Link href="/admin" className="mt-4 inline-block font-semibold text-blue-600 hover:underline">
                  Open Admin Dashboard
                </Link>
              </>
            ) : (
              <>
                <h2 className="text-lg font-semibold">Need help?</h2>
                <p className="mt-2 text-slate-600">
                  Visit our store to browse the latest products.
                </p>
              </>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}