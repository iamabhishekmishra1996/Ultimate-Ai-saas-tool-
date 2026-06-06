'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag } from 'lucide-react';
// import Link from 'next/link';

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

import { loadStripe } from "@stripe/stripe-js";
import { useState } from "react";

export default function CartSidebar({ isOpen, onClose }: CartSidebarProps) {
  const [loading, setLoading] = useState(false);

  const handleCheckout = async () => {
    setLoading(true);
    try {
      const stripe = await loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || 'pk_test_placeholder');
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: [{ name: 'Cyber Hoodie', price: 120, quantity: 1, image: 'https://via.placeholder.com/150' }]
        }),
      });
      const session = await response.json();
      if (stripe && session.id) {
        // @ts-ignore
        await stripe.redirectToCheckout({ sessionId: session.id });
      }
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black z-40"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full sm:w-[400px] bg-zinc-900 border-l border-zinc-800 z-50 p-6 flex flex-col text-white"
          >
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <ShoppingBag size={20} /> CART (1)
              </h2>
              <button onClick={onClose} className="p-2 hover:bg-zinc-800 rounded-full transition-colors">
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto">
              {/* Mock Cart Item */}
              <div className="flex gap-4 p-4 bg-zinc-800/50 rounded-lg mb-4 border border-zinc-700/50">
                <div className="w-20 h-20 bg-zinc-800 rounded-md flex items-center justify-center">
                  <div className="w-10 h-10 bg-white rounded-full" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-lg">Cyber Hoodie</h3>
                  <p className="text-zinc-400 text-sm mb-2">Color: White | Size: L</p>
                  <div className="flex justify-between items-center">
                    <span className="font-bold">$120.00</span>
                    <button className="text-xs text-red-400 hover:text-red-300">Remove</button>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-zinc-800 pt-6 mt-6">
              <div className="flex justify-between mb-4">
                <span className="text-zinc-400">Subtotal</span>
                <span className="font-bold">$120.00</span>
              </div>
              <button onClick={handleCheckout} disabled={loading} className="w-full bg-white text-black py-4 rounded-lg font-bold hover:bg-zinc-200 transition-colors">
                {loading ? 'PROCESSING...' : 'CHECKOUT'}
              </button>
              <p className="text-center text-xs text-zinc-500 mt-4">
                Taxes and shipping calculated at checkout
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
