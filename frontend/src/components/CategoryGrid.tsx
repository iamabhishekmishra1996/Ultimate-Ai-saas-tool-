import React from 'react';
import Image from 'next/image';

const categories = [
  { id: '1', name: 'Pooja Needs', color: 'bg-orange-50' },
  { id: '2', name: 'Incense & Dhoop', color: 'bg-yellow-50' },
  { id: '3', name: 'Brass Idols', color: 'bg-amber-50' },
  { id: '4', name: 'Spiritual Books', color: 'bg-red-50' },
  { id: '5', name: 'Rudraksha & Malas', color: 'bg-rose-50' },
  { id: '6', name: 'Meditation', color: 'bg-indigo-50' },
  { id: '7', name: 'Gifting', color: 'bg-pink-50' },
  { id: '8', name: 'Festive Special', color: 'bg-saffron-light/20' },
];

export default function CategoryGrid() {
  return (
    <div className="px-4 py-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-extrabold text-gray-800 tracking-tight">Shop by Category</h3>
      </div>

      <div className="grid grid-cols-4 md:grid-cols-8 gap-y-6 gap-x-2">
        {categories.map((category) => (
          <div key={category.id} className="flex flex-col items-center group cursor-pointer">
            <div className={`w-16 h-16 sm:w-20 sm:h-20 ${category.color} rounded-2xl flex items-center justify-center mb-2 shadow-sm border border-gray-100 group-hover:shadow-md transition-all`}>
               {/* Minimal abstract placeholder instead of images for now */}
               <div className="w-8 h-8 bg-black/5 rounded-full"></div>
            </div>
            <span className="text-xs font-medium text-center text-gray-700 leading-tight group-hover:text-saffron transition-colors px-1">{category.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
