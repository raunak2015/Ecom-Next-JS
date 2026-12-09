import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Suspense } from "react";
import Footer from "@/components/footer";
import AuthNavbar from "@/components/AuthNavbar";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ShopSphere",
  description: "Your online shopping destination",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen bg-[#FFFFFF] text-[#333333] antialiased">
        <Suspense
          fallback={
            <div className="h-[72px] border-b border-[#F5F5F5] bg-[#FFFFFF]" aria-hidden="true" />
          }
        >
          <AuthNavbar />
        </Suspense>

        <main className="min-h-screen bg-[#FFFFFF]">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}
