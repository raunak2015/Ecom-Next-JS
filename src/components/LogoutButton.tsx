import { signOut } from "@/lib/auth";

async function logout() {
  "use server";
  await signOut({ redirectTo: "/login" });
}

export default function LogoutButton({ className = "" }: { className?: string }) {
  return (
    <form action={logout}>
      <button
        type="submit"
        className={
          className ||
          "h-[40px] rounded-[2px] bg-[#F0F0F0] px-4 text-[14px] font-medium text-[#E83F01] hover:bg-[#F5F5F5]"
        }
      >
        Logout
      </button>
    </form>
  );
}
