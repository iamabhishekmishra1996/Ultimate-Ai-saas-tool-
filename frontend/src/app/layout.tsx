import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SoulStore | Spiritual Products & More",
  description: "Your one-stop destination for authentic spiritual products, pooja samagri, and divine idols.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} pb-16 md:pb-0 min-h-screen bg-gray-50 flex flex-col`}>
        <Header />
        <main className="flex-grow max-w-7xl mx-auto w-full">
          {children}
        </main>
        <BottomNav />
      </body>
    </html>
  );
}
