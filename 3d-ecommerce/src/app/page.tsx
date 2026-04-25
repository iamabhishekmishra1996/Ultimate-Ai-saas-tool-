'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import Navbar from '@/components/Navbar';
import CanvasScene from '@/components/CanvasScene';
import Link from 'next/link';

export default function Home() {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-text', {
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power4.out',
        delay: 0.5
      });
      gsap.from('.hero-sub', {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        delay: 1
      });
      gsap.from('.hero-btn', {
        scale: 0.8,
        opacity: 0,
        duration: 0.8,
        ease: 'back.out(1.7)',
        delay: 1.2
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <main ref={containerRef} className="relative w-full h-screen overflow-hidden bg-black text-white selection:bg-white selection:text-black">
      <Navbar />

      {/* 3D Background Scene */}
      <div className="absolute inset-0 z-0">
        <CanvasScene isHomepage />
      </div>

      {/* Foreground Content */}
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center pointer-events-none px-4">
        <div className="text-center mix-blend-difference">
          <h1 className="hero-text text-6xl md:text-9xl font-black tracking-tighter mb-4 uppercase">
            Future
          </h1>
          <h1 className="hero-text text-6xl md:text-9xl font-black tracking-tighter mb-4 uppercase">
            Classics
          </h1>
          <p className="hero-sub text-lg md:text-xl font-light tracking-widest text-zinc-300 mb-8 max-w-md mx-auto">
            Experience fashion in a new dimension. Premium streetwear designed for the modern era.
          </p>
          <div className="pointer-events-auto hero-btn">
            <Link
              href="/product/1"
              className="inline-block bg-white text-black px-10 py-4 font-bold tracking-widest hover:bg-zinc-200 transition-all hover:scale-105"
            >
              EXPLORE COLLECTION
            </Link>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-8 left-8 z-10 text-xs font-mono tracking-widest text-zinc-500 hidden md:block">
        SCROLL TO EXPLORE
      </div>
      <div className="absolute bottom-8 right-8 z-10 text-xs font-mono tracking-widest text-zinc-500 hidden md:block">
        FW / 2024
      </div>
    </main>
  );
}
