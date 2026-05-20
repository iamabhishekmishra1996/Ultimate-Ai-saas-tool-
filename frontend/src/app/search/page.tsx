"use client";

import { useState } from "react";
import { Search, MapPin, Users, History, BookOpen } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function SearchPage() {
  const [activeTab, setActiveTab] = useState("नाम");
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const tabs = ["नाम", "गोत्र", "शहर", "Mobile"];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setIsSearching(true);
    // Simulate network delay
    setTimeout(() => {
      setIsSearching(false);
      setHasSearched(true);
    }, 800);
  };

  return (
    <div className="flex flex-col p-4 space-y-6 pb-20">
      <h1 className="text-2xl font-bold text-brij-maroon mb-2">अपना परिवार खोजें</h1>

      {/* Search Input Area */}
      <div className="bg-white p-4 rounded-xl shadow-md border border-brij-gold/30">
        <div className="flex border-b border-gray-200 mb-4 overflow-x-auto scrollbar-hide">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 font-bold whitespace-nowrap transition-colors relative ${
                activeTab === tab ? "text-brij-saffron" : "text-gray-500"
              }`}
            >
              {tab} से
              {activeTab === tab && (
                <motion.div layoutId="searchTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-brij-saffron" />
              )}
            </button>
          ))}
        </div>

        <form onSubmit={handleSearch} className="relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={`${activeTab} दर्ज करें...`}
            className="w-full bg-parchment border border-brij-gold/50 rounded-lg py-3 pl-4 pr-12 outline-none focus:border-brij-saffron transition-colors text-lg font-medium"
          />
          <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-brij-saffron text-white rounded-md hover:bg-orange-600 transition-colors">
            <Search size={20} />
          </button>
        </form>
      </div>

      {/* Loading State */}
      {isSearching && (
        <div className="flex flex-col items-center justify-center py-10 opacity-70">
          <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }} className="mb-4">
            <span className="text-4xl">🔱</span>
          </motion.div>
          <p className="text-brij-maroon font-medium">बृज बही में खोजा जा रहा है...</p>
        </div>
      )}

      {/* Results Area */}
      {!isSearching && hasSearched && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">

          {/* Emotional Message */}
          <div className="bg-green-50 border border-green-200 text-green-800 p-4 rounded-lg text-center font-medium">
            <p>आपके परिवार का 74 साल पुराना रिश्ता वृंदावन से है 🙏</p>
          </div>

          <p className="text-sm font-bold text-gray-500">परिणाम (1)</p>

          {/* Result Card */}
          <div className="bg-parchment border border-brij-gold rounded-xl p-5 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 p-2 opacity-10"><History size={64} /></div>

            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-bold text-brij-maroon flex items-center gap-2">
                  <span>🔱</span> शर्मा परिवार
                </h3>
                <div className="flex items-center gap-2 text-sm text-gray-600 mt-1">
                  <span className="font-semibold bg-white/50 px-2 py-0.5 rounded border border-brij-gold/30">गोत्र: कश्यप</span>
                  <span className="flex items-center gap-1"><MapPin size={14} /> मेरठ, UP</span>
                </div>
              </div>
            </div>

            <div className="bg-white/60 rounded-lg p-3 mb-4 border border-brij-gold/20">
              <div className="flex justify-between text-sm mb-2">
                <span className="font-bold text-brij-black flex items-center gap-1"><Users size={16} /> 4 पीढ़ियाँ</span>
                <span className="text-brij-saffron font-bold">1952 - 2026</span>
              </div>
              {/* Timeline bar */}
              <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden flex">
                <div className="w-1/4 h-full bg-brij-maroon border-r border-white"></div>
                <div className="w-1/4 h-full bg-brij-saffron border-r border-white"></div>
                <div className="w-1/4 h-full bg-brij-gold border-r border-white"></div>
                <div className="w-1/4 h-full bg-green-600"></div>
              </div>
            </div>

            <Link href="/profile" className="w-full block text-center border-2 border-brij-maroon text-brij-maroon font-bold py-2 rounded-lg hover:bg-brij-maroon hover:text-white transition-colors">
              पूरा रिकॉर्ड देखें
            </Link>
          </div>

        </motion.div>
      )}

      {/* Empty State / Initial State */}
      {!isSearching && !hasSearched && (
        <div className="flex flex-col items-center justify-center py-10 opacity-60 text-center px-4">
          <BookOpen size={48} className="text-brij-gold mb-4" />
          <p className="text-brij-maroon font-medium mb-2">अपनी जड़ों को खोजें</p>
          <p className="text-sm text-gray-600">
            अपने पूर्वजों का इतिहास जानने के लिए नाम, गोत्र या मोबाइल नंबर से खोजें।
          </p>
        </div>
      )}
    </div>
  );
}
