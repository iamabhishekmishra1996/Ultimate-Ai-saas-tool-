import React from 'react';
import { Home, Grid, ShoppingCart, User } from 'lucide-react';

export default function BottomNav() {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 pb-safe z-50">
      <div className="flex justify-around items-center h-16">
        <button className="flex flex-col items-center justify-center w-full h-full text-saffron">
          <Home className="w-6 h-6 mb-1" />
          <span className="text-[10px] font-medium">Home</span>
        </button>

        <button className="flex flex-col items-center justify-center w-full h-full text-gray-400 hover:text-gray-600">
          <Grid className="w-6 h-6 mb-1" />
          <span className="text-[10px] font-medium">Categories</span>
        </button>

        <button className="flex flex-col items-center justify-center w-full h-full text-gray-400 hover:text-gray-600 relative">
          <ShoppingCart className="w-6 h-6 mb-1" />
          <span className="text-[10px] font-medium">Cart</span>
          <span className="absolute top-2 right-6 w-4 h-4 bg-saffron text-white text-[10px] font-bold flex items-center justify-center rounded-full">0</span>
        </button>

        <button className="flex flex-col items-center justify-center w-full h-full text-gray-400 hover:text-gray-600">
          <User className="w-6 h-6 mb-1" />
          <span className="text-[10px] font-medium">Profile</span>
        </button>
      </div>
    </div>
  );
}
