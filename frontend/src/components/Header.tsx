import React from 'react';
import { Search, ShoppingCart, User, MapPin } from 'lucide-react';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">

        {/* Left Section: Logo & Location */}
        <div className="flex flex-col md:flex-row md:items-center gap-1 md:gap-6 w-full md:w-auto">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-saffron rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg leading-none">S</span>
            </div>
            <h1 className="text-xl font-bold text-gray-800 tracking-tight hidden sm:block">SoulStore</h1>
          </div>

          <div className="flex items-center text-sm">
            <MapPin className="w-4 h-4 text-saffron mr-1 flex-shrink-0" />
            <div className="flex flex-col">
              <span className="font-bold text-gray-800 truncate max-w-[150px] sm:max-w-[200px]">Delivery to Delhi</span>
              <span className="text-xs text-gray-500 truncate max-w-[150px] sm:max-w-[200px]">Delivery in 3-5 Days</span>
            </div>
          </div>
        </div>

        {/* Center Section: Search Bar (Hidden on very small screens, visible on mobile via separate component if needed, but keeping here for simplicity) */}
        <div className="hidden sm:flex flex-1 max-w-2xl mx-auto relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2.5 border border-gray-200 rounded-xl leading-5 bg-gray-50 placeholder-gray-400 focus:outline-none focus:bg-white focus:ring-1 focus:ring-saffron focus:border-saffron sm:text-sm transition-colors"
            placeholder="Search for 'Incense Sticks', 'Idols'..."
          />
        </div>

        {/* Right Section: Profile & Cart */}
        <div className="flex items-center gap-4">
          <button className="hidden sm:flex items-center gap-1 text-gray-700 hover:text-saffron transition-colors">
            <User className="w-6 h-6" />
            <span className="text-sm font-medium">Login</span>
          </button>

          <button className="bg-saffron hover:bg-saffron-dark text-white px-4 py-2 rounded-lg flex items-center gap-2 font-medium transition-colors shadow-sm">
            <ShoppingCart className="w-5 h-5" />
            <div className="hidden sm:flex flex-col text-left">
              <span className="text-xs leading-none opacity-90">Cart</span>
              <span className="text-sm leading-none font-bold">₹0</span>
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Search Bar */}
      <div className="sm:hidden px-4 pb-3">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2.5 border border-gray-200 rounded-xl leading-5 bg-gray-50 placeholder-gray-400 focus:outline-none focus:bg-white focus:ring-1 focus:ring-saffron focus:border-saffron text-sm transition-colors"
            placeholder="Search for spiritual products..."
          />
        </div>
      </div>
    </header>
  );
}
