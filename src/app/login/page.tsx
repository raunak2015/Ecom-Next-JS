"use client";

import Link from "next/link";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");
    setIsLoading(true);

    try {
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (!result) {
        setErrorMessage("Login failed. Please try again.");
        setIsLoading(false);
        return;
      }

      if (result.error === "CredentialsSignin") {
        setErrorMessage("Incorrect email or password.");
        setIsLoading(false);
        return;
      }

      if (result.error) {
        setErrorMessage("Login is temporarily unavailable. Please try again later.");
        setIsLoading(false);
        return;
      }

      if (email === "admin@gmail.com") {
        router.push("/admin");
        router.refresh();
      } else {
        router.push("/");
        router.refresh();
      }
    } catch {
      setErrorMessage("Login failed. Please try again.");
      setIsLoading(false);
    }
  }

  return (
    <main className="flex min-h-[calc(100vh-150px)] items-center justify-center bg-[#FFFFFF] px-4 py-10">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-[16px] border border-[#F5F5F5] bg-[#FFFFFF] p-6 shadow-[0_1px_4px_0_rgba(0,0,0,0.12)] sm:p-8"
      >
        <h1 className="text-3xl font-bold text-[#212121]">Login</h1>
        <p className="mt-2 text-[16px] text-[#666666]">Enter your account details.</p>

        <div className="mt-6">
          <label htmlFor="email" className="block text-[12px] font-medium text-[#666666]">
            Email
          </label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Enter email"
            className="mt-2 w-full rounded-[2px] border border-[#F0F0F0] bg-[#FFFFFF] px-3 py-3 text-[16px] text-[#3D3D3D] placeholder-[#666666] outline-none focus:border-[#2874F0]"
          />
        </div>

        <div className="mt-4">
          <label htmlFor="password" className="block text-[12px] font-medium text-[#666666]">
            Password
          </label>
          <input
            id="password"
            type="password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Enter password"
            className="mt-2 w-full rounded-[2px] border border-[#F0F0F0] bg-[#FFFFFF] px-3 py-3 text-[16px] text-[#3D3D3D] placeholder-[#666666] outline-none focus:border-[#2874F0]"
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="mt-6 h-[50px] w-full rounded-[2px] bg-[#2A55E5] px-6 text-[18px] font-normal text-[#FFFFFF] hover:bg-[#012FE2] disabled:cursor-not-allowed disabled:bg-[#C2C2C2]"
        >
          {isLoading ? "Logging in..." : "Login"}
        </button>

        {errorMessage && (
          <p className="mt-4 text-center text-[12px] text-[#E83F01]">
            {errorMessage}
          </p>
        )}

        <p className="mt-5 text-center text-[14px] text-[#666666]">
          Don&apos;t have an account?{" "}
          <Link href="/register" className="font-medium text-[#2874F0] hover:text-[#012FE2]">
            Register
          </Link>
        </p>
      </form>
    </main>
  );
}