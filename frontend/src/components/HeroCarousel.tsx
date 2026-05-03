import React from 'react';

export default function HeroCarousel() {
  return (
    <div className="w-full px-4 pt-4 md:pt-6">
      <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-orange-100 to-saffron-light/30 aspect-[21/9] md:aspect-[21/6] flex items-center justify-between p-6 md:p-10 border border-orange-200/50">
        <div className="z-10 max-w-sm">
          <span className="inline-block px-3 py-1 bg-saffron text-white text-xs font-bold rounded-full mb-3 shadow-sm">Special Offer</span>
          <h2 className="text-2xl md:text-4xl font-extrabold text-gray-800 mb-2 leading-tight">Divine Essentials <br className="hidden md:block" />for Everyday Pooja</h2>
          <p className="text-sm md:text-base text-gray-600 mb-4 font-medium">Up to 30% off on premium incense and brassware.</p>
          <button className="bg-white text-saffron-dark font-bold px-6 py-2.5 rounded-xl shadow-md hover:shadow-lg transition-all text-sm">
            Shop Now
          </button>
        </div>

        {/* Placeholder for Hero Image */}
        <div className="absolute right-[-10%] bottom-[-20%] w-2/3 h-[150%] opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-saffron to-transparent mix-blend-multiply pointer-events-none rounded-full blur-3xl"></div>
        <div className="hidden sm:block absolute right-10 top-1/2 -translate-y-1/2 w-48 h-48 md:w-64 md:h-64 bg-saffron/10 rounded-full blur-2xl"></div>
      </div>
    </div>
  );
}
