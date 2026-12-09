"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsLoading(true);
    setMessage("");

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Registration failed");
        setIsLoading(false);
        return;
      }

      setMessage(data.message || "User registered successfully");

      setTimeout(() => {
        router.push("/login");
      }, 800);
    } catch {
      setMessage("Registration failed");
      setIsLoading(false);
    }
  }

  return (
    <main className="flex min-h-[calc(100vh-150px)] items-center justify-center bg-[#FFFFFF] px-4 py-10">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-[16px] border border-[#F5F5F5] bg-[#FFFFFF] p-6 shadow-[0_1px_4px_0_rgba(0,0,0,0.12)] sm:p-8"
      >
        <h1 className="text-3xl font-bold text-[#212121]">Register</h1>
        <p className="mt-2 text-[16px] text-[#666666]">Create a new account.</p>

        <div className="mt-6">
          <label htmlFor="name" className="block text-[12px] font-medium text-[#666666]">
            Name
          </label>
          <input
            id="name"
            type="text"
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Enter name"
            className="mt-2 w-full rounded-[2px] border border-[#F0F0F0] bg-[#FFFFFF] px-3 py-3 text-[16px] text-[#3D3D3D] placeholder-[#666666] outline-none focus:border-[#2874F0]"
          />
        </div>

        <div className="mt-4">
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
          {isLoading ? "Registering..." : "Register"}
        </button>

        {message && (
          <p className="mt-4 text-center text-[12px] text-[#333333]">
            {message}
          </p>
        )}

        <p className="mt-5 text-center text-[14px] text-[#666666]">
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-[#2874F0] hover:text-[#012FE2]">
            Login
          </Link>
        </p>
      </form>
    </main>
  );
}
