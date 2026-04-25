'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import CanvasScene from '@/components/CanvasScene';
// import { useParams } from 'next/navigation';

const COLORS = [
  { name: 'Onyx', hex: '#111111' },
  { name: 'Bone', hex: '#e3dfd8' },
  { name: 'Crimson', hex: '#8b0000' }
];

const SIZES = ['S', 'M', 'L', 'XL'];

export default function ProductPage() {
  // const params = useParams();
  const [selectedColor, setSelectedColor] = useState(COLORS[0]);
  const [selectedSize, setSelectedSize] = useState('L');
  const [isAdding, setIsAdding] = useState(false);

  const handleAddToCart = () => {
    setIsAdding(true);
    setTimeout(() => setIsAdding(false), 1000);
  };

  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen pt-20">
        {/* 3D Viewer Section */}
        <div className="relative h-[50vh] lg:h-auto w-full bg-zinc-950 border-b lg:border-b-0 lg:border-r border-zinc-900">
          <Link href="/" className="absolute top-6 left-6 z-20 flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors">
            <ArrowLeft size={16} /> BACK
          </Link>

          <div className="absolute inset-0 z-10">
            <CanvasScene color={selectedColor.hex} />
          </div>

          <div className="absolute bottom-6 right-6 z-20 text-xs font-mono text-zinc-500">
            DRAG TO ROTATE
          </div>
        </div>

        {/* Product Details Section */}
        <div className="flex flex-col justify-center px-8 py-12 lg:px-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl md:text-5xl font-black uppercase mb-2">Cyber Hoodie</h1>
            <p className="text-2xl font-light text-zinc-300 mb-8">$120.00</p>

            <p className="text-zinc-400 leading-relaxed mb-10 max-w-md">
              Engineered for the urban dystopia. Features oversized drop shoulders, heavy-weight 500gsm cotton, and a double-layered hood.
            </p>

            {/* Color Selection */}
            <div className="mb-8">
              <h3 className="text-sm font-bold tracking-widest mb-4">COLOR: <span className="text-zinc-400 font-normal">{selectedColor.name}</span></h3>
              <div className="flex gap-4">
                {COLORS.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color)}
                    className={`w-10 h-10 rounded-full border-2 transition-all ${
                      selectedColor.name === color.name ? 'border-white scale-110' : 'border-transparent hover:border-zinc-500'
                    }`}
                    style={{ backgroundColor: color.hex }}
                    aria-label={`Select ${color.name}`}
                  />
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <div className="mb-10">
              <div className="flex justify-between items-end mb-4">
                <h3 className="text-sm font-bold tracking-widest">SIZE</h3>
                <button className="text-xs text-zinc-500 underline hover:text-white">Size Guide</button>
              </div>
              <div className="grid grid-cols-4 gap-3">
                {SIZES.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-3 text-sm font-bold border transition-colors ${
                      selectedSize === size
                        ? 'border-white bg-white text-black'
                        : 'border-zinc-800 text-zinc-400 hover:border-zinc-500'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Add to Cart Button */}
            <button
              onClick={handleAddToCart}
              disabled={isAdding}
              className="w-full bg-white text-black py-5 font-bold tracking-widest flex items-center justify-center gap-3 hover:bg-zinc-200 transition-colors relative overflow-hidden"
            >
              <AnimatePresence mode="wait">
                {isAdding ? (
                  <motion.span
                    key="adding"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    ADDED TO CART
                  </motion.span>
                ) : (
                  <motion.span
                    key="add"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    className="flex items-center gap-2"
                  >
                    <ShoppingBag size={20} /> ADD TO CART
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            {/* Extra Info */}
            <div className="mt-8 border-t border-zinc-900 pt-8 grid grid-cols-2 gap-4 text-xs text-zinc-500">
              <div>
                <p className="font-bold text-zinc-300 mb-1">SHIPPING</p>
                <p>Free worldwide shipping over $200</p>
              </div>
              <div>
                <p className="font-bold text-zinc-300 mb-1">RETURNS</p>
                <p>14-day return policy</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
