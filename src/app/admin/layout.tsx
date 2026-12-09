import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login?callbackUrl=/admin");
  }

  if (session.user.role !== "admin") {
    return (
      <main className="min-h-[calc(100vh-150px)] bg-[#FFFFFF] px-4 py-12 sm:px-6">
        <div className="mx-auto max-w-[1200px]">
          <div className="mx-auto max-w-lg rounded-[16px] border border-[#F5F5F5] bg-[#FFFFFF] p-8 text-center shadow-[0_1px_4px_0_rgba(0,0,0,0.12)]">
            <p className="text-[12px] font-semibold uppercase tracking-widest text-[#E83F01]">
              Restricted Area
            </p>
            <h1 className="mt-2 text-2xl font-bold text-[#212121]">Access Denied</h1>
            <p className="mt-2 text-[16px] text-[#666666]">
              Admin access is required to view this page.
            </p>
            <Link
              href="/"
              className="mt-6 inline-flex h-[40px] items-center rounded-[2px] bg-[#2A55E5] px-5 text-[16px] font-normal text-[#FFFFFF] hover:bg-[#012FE2]"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return <>{children}</>;
}
