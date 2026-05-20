"use client";

import Link from "next/link";
import { Home, BookOpen, Search, Map, User } from "lucide-react";
import { usePathname } from "next/navigation";

export default function BottomNav() {
  const pathname = usePathname();

  if (pathname === "/") return null; // Don't show on splash screen

  const links = [
    { href: "/home", icon: Home, label: "होम" },
    { href: "/profile", icon: BookOpen, label: "बही" },
    { href: "/search", icon: Search, label: "खोजें" },
    { href: "/guide", icon: Map, label: "तीर्थ" },
    { href: "/profile", icon: User, label: "प्रोफ़ाइल" }, // using profile for user as well for now
  ];

  return (
    <nav className="fixed bottom-0 w-full bg-brij-cream border-t border-brij-gold shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] z-50 md:hidden">
      <div className="flex justify-around items-center h-16">
        {links.map((link) => {
          const isActive = pathname === link.href;
          const Icon = link.icon;
          return (
            <Link
              key={link.label}
              href={link.href}
              className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${
                isActive ? "text-brij-maroon" : "text-brij-black/60"
              }`}
            >
              <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
              <span className="text-[10px] font-medium">{link.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
