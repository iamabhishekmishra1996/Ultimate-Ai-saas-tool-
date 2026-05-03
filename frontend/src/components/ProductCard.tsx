import React from 'react';
import { Product } from '@/lib/mockData';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);

  return (
    <div className="w-[140px] sm:w-[160px] md:w-[180px] rounded-xl border border-gray-200 bg-white overflow-hidden flex flex-col relative group shadow-sm hover:shadow-md transition-shadow h-full">

      {/* Product Image Placeholder */}
      <div className={`w-full aspect-square ${product.imageUrl} relative flex items-center justify-center p-4`}>
         {discount > 0 && (
           <div className="absolute top-0 left-0 bg-saffron text-white text-[10px] font-bold px-2 py-1 rounded-br-lg z-10">
             {discount}% OFF
           </div>
         )}
         {/* Placeholder for actual image */}
         <div className="w-16 h-16 bg-black/5 rounded-full"></div>
      </div>

      {/* Product Details */}
      <div className="p-3 flex flex-col flex-grow">
        <h4 className="text-xs sm:text-sm text-gray-800 font-medium line-clamp-2 leading-tight min-h-[2.5rem]">
          {product.name}
        </h4>
        <div className="text-[10px] sm:text-xs text-gray-500 mt-1 mb-2">
          {product.weight}
        </div>

        <div className="mt-auto flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-sm font-bold text-gray-800 leading-none">₹{product.price}</span>
            {product.mrp > product.price && (
              <span className="text-[10px] text-gray-400 line-through mt-0.5 leading-none">₹{product.mrp}</span>
            )}
          </div>

          <button className="border border-saffron text-saffron font-bold text-xs px-4 py-1.5 rounded-lg hover:bg-saffron hover:text-white transition-colors uppercase bg-saffron/5">
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
