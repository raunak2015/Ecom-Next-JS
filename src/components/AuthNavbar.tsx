import { auth } from "@/lib/auth";
import Navbar from "@/components/navbar";

export default async function AuthNavbar() {
  const session = await auth();

  return <Navbar isLoggedIn={Boolean(session?.user?.id)} />;
}
