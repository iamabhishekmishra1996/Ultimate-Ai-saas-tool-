import React from 'react';
import HeroCarousel from '@/components/HeroCarousel';
import CategoryGrid from '@/components/CategoryGrid';
import ProductShelves from '@/components/ProductShelves';
import { bestsellers, poojaEssentials } from '@/lib/mockData';

export default function Home() {
  return (
    <div className="flex flex-col gap-2 pb-8">
      <HeroCarousel />

      {/* Visual separator */}
      <div className="h-2 w-full bg-gray-100 mt-2"></div>

      <CategoryGrid />

      <div className="h-2 w-full bg-gray-100"></div>

      <ProductShelves title="Bestsellers" products={bestsellers} />

      <div className="h-2 w-full bg-gray-100"></div>

      <ProductShelves title="Daily Pooja Essentials" products={poojaEssentials} />
    </div>
  );
}
