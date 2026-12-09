import { auth } from "@/lib/auth";
import Navbar from "@/components/navbar";
import LogoutButton from "@/components/LogoutButton";

export default async function AuthNavbar() {
  const session = await auth();

  return (
    <Navbar
      isLoggedIn={Boolean(session?.user?.id)}
      isAdmin={session?.user?.role === "admin"}
      logoutButton={session?.user?.id ? <LogoutButton /> : null}
    />
  );
}
