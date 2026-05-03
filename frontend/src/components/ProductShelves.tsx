import React from 'react';
import ProductCard from './ProductCard';

// Dummy type, will be imported from mockData later
type Product = {
  id: string;
  name: string;
  weight: string;
  price: number;
  mrp: number;
  imageUrl: string;
};

interface ProductShelvesProps {
  title: string;
  products: Product[];
}

export default function ProductShelves({ title, products }: ProductShelvesProps) {
  return (
    <div className="px-4 py-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-extrabold text-gray-800 tracking-tight">{title}</h3>
        <button className="text-sm font-bold text-saffron hover:text-saffron-dark transition-colors">See all</button>
      </div>

      <div className="flex overflow-x-auto gap-4 pb-4 scrollbar-hide snap-x">
        {products.map((product) => (
          <div key={product.id} className="snap-start shrink-0">
             <ProductCard product={product} />
          </div>
        ))}
      </div>
    </div>
  );
}
