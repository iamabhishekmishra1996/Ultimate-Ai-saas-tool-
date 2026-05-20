import type { Metadata } from "next";
import { Noto_Serif_Devanagari } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";

const notoDevanagari = Noto_Serif_Devanagari({
  subsets: ["devanagari", "latin"],
  weight: ['400', '500', '600', '700'],
  variable: '--font-devanagari',
});

export const metadata: Metadata = {
  title: "बृज बही | Braj Bahi",
  description: "India's first and most powerful Digital Teerth Register and Spiritual Heritage Platform.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hi">
      <body className={`${notoDevanagari.className} pb-16 md:pb-0 min-h-screen bg-parchment flex flex-col text-brij-black`}>
        <Header />
        <main className="flex-grow max-w-md mx-auto w-full md:max-w-2xl lg:max-w-4xl shadow-2xl bg-parchment min-h-screen">
          {children}
        </main>
        <BottomNav />
      </body>
    </html>
  );
}
