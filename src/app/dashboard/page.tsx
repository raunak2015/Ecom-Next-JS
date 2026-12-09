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
    <main className="min-h-screen bg-[#FFFFFF] px-4 py-10 text-[#333333] sm:px-6">
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-col gap-6 rounded-[16px] bg-[#F0F0F0] p-6 shadow-[0_1px_4px_0_rgba(0,0,0,0.12)] sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-wide text-[#2874F0]">
              ShopSphere
            </p>
            <h1 className="mt-2 text-3xl font-bold text-[#212121] sm:text-4xl">Dashboard</h1>
            <p className="mt-2 text-[16px] text-[#666666]">{welcomeMessage}</p>
          </div>

          <form action={logout}>
            <button
              type="submit"
              className="h-[40px] w-full rounded-[2px] bg-[#2A55E5] px-5 text-[16px] font-normal text-[#FFFFFF] hover:bg-[#012FE2] sm:w-auto"
            >
              Logout
            </button>
          </form>
        </div>

        <section className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-[16px] border border-[#F5F5F5] bg-[#FFFFFF] p-6 shadow-[0_1px_4px_0_rgba(0,0,0,0.12)]">
            <h2 className="text-lg font-semibold text-[#212121]">Your account</h2>
            <p className="mt-2 text-[16px] text-[#666666]">
              You are signed in and ready to shop.
            </p>
          </div>

          <div className="rounded-[16px] border border-[#F5F5F5] bg-[#FFFFFF] p-6 shadow-[0_1px_4px_0_rgba(0,0,0,0.12)]">
            <h2 className="text-lg font-semibold text-[#212121]">Your orders</h2>
            <p className="mt-2 text-[16px] text-[#666666]">
              Review your order history and delivery status.
            </p>
            <Link href="/orders" className="mt-4 inline-block font-medium text-[#2874F0] hover:text-[#012FE2]">
              View My Orders
            </Link>
          </div>

          <div className="rounded-[16px] border border-[#F5F5F5] bg-[#FFFFFF] p-6 shadow-[0_1px_4px_0_rgba(0,0,0,0.12)] sm:col-span-2 lg:col-span-1">
            {session.user?.role === "admin" ? (
              <>
                <h2 className="text-lg font-semibold text-[#212121]">Store administration</h2>
                <p className="mt-2 text-[16px] text-[#666666]">Manage products, orders, and store information.</p>
                <Link href="/admin" className="mt-4 inline-block font-medium text-[#2874F0] hover:text-[#012FE2]">
                  Open Admin Dashboard
                </Link>
              </>
            ) : (
              <>
                <h2 className="text-lg font-semibold text-[#212121]">Need help?</h2>
                <p className="mt-2 text-[16px] text-[#666666]">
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