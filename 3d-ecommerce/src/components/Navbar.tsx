'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ShoppingBag, Menu, Search } from 'lucide-react';
import CartSidebar from './CartSidebar';

export default function Navbar() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 w-full z-30 px-6 py-4 flex justify-between items-center mix-blend-difference text-white">
        <div className="flex items-center gap-6">
          <button className="hover:opacity-70 transition-opacity">
            <Menu size={24} />
          </button>
          <Link href="/" className="text-2xl font-black tracking-tighter">
            VØID
          </Link>
        </div>

        <div className="hidden md:flex gap-8 text-sm font-medium tracking-widest">
          <Link href="#" className="hover:text-zinc-400 transition-colors">SHOP</Link>
          <Link href="#" className="hover:text-zinc-400 transition-colors">COLLECTIONS</Link>
          <Link href="#" className="hover:text-zinc-400 transition-colors">ABOUT</Link>
        </div>

        <div className="flex items-center gap-6">
          <button className="hover:opacity-70 transition-opacity hidden sm:block">
            <Search size={20} />
          </button>
          <button
            className="hover:opacity-70 transition-opacity relative"
            onClick={() => setIsCartOpen(true)}
          >
            <ShoppingBag size={20} />
            <span className="absolute -top-1 -right-2 bg-white text-black text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
              1
            </span>
          </button>
        </div>
      </nav>

      <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}
