"use client";

import Link from "next/link";
import { Search, UserCircle2 } from "lucide-react";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();

  if (pathname === "/") return null; // Don't show on splash screen

  return (
    <header className="sticky top-0 z-50 w-full bg-brij-maroon text-brij-gold shadow-md">
      <div className="flex h-16 items-center justify-between px-4 max-w-7xl mx-auto">
        <Link href="/home" className="flex items-center gap-2">
          <span className="text-2xl font-bold">🔱 बृज बही</span>
        </Link>

        <div className="flex items-center gap-4">
          <Link href="/search" className="hover:text-brij-cream transition-colors">
            <Search size={24} />
          </Link>
          <Link href="/profile" className="hover:text-brij-cream transition-colors">
            <UserCircle2 size={24} />
          </Link>
        </div>
      </div>
    </header>
  );
}
