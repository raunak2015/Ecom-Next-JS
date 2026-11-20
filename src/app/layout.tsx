import type { Metadata } from "next";
import { Suspense } from "react";
import Footer from "@/components/footer";
import AuthNavbar from "@/components/AuthNavbar";
import "./globals.css";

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
    <html lang="en">
      <body>
        <Suspense
          fallback={
            <div className="h-[72px] border-b border-slate-200 bg-white" aria-hidden="true" />
          }
        >
          <AuthNavbar />
        </Suspense>

        <main className="min-h-screen">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}
