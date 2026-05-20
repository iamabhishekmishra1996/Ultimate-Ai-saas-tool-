"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Search, PenLine, BookOpen, Scroll, Map, Users } from "lucide-react";
import { motion } from "framer-motion";

export default function HomePage() {
  const [familiesCount, setFamiliesCount] = useState(12489);
  const [visitsToday, setVisitsToday] = useState(432);
  const [generationsCount] = useState(48210);

  // Simulate live counter increment
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.7) setVisitsToday((prev) => prev + 1);
      if (Math.random() > 0.9) setFamiliesCount((prev) => prev + 1);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col p-4 space-y-6 pb-20">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-parchment border-2 border-brij-gold rounded-xl p-6 shadow-lg relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none"
             style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'20\' height=\'20\' viewBox=\'0 0 20 20\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M0 0h20v20H0V0zm10 17L3 10l7-7 7 7-7 7z\' fill=\'%238B0000\' fill-opacity=\'1\' fill-rule=\'evenodd\'/%3E%3C/svg%3E")' }}>
        </div>

        <h2 className="text-3xl font-bold text-brij-maroon mb-2 leading-tight relative z-10">
          क्या आपके परिवार का <br/>वृंदावन से रिश्ता <br/>दर्ज है?
        </h2>
        <p className="text-brij-black/80 font-medium mb-6 relative z-10">
          4 पीढ़ियों का इतिहास — एक जगह — हमेशा के लिए
        </p>

        <div className="flex flex-col gap-3 relative z-10">
          <Link href="/search" className="w-full flex items-center justify-center gap-2 bg-brij-gold text-brij-maroon font-bold py-3 px-4 rounded-lg shadow-md hover:bg-yellow-400 transition-colors">
            <Search size={20} />
            अपना परिवार खोजें
          </Link>
          <Link href="/new-record" className="w-full flex items-center justify-center gap-2 bg-brij-saffron text-white font-bold py-3 px-4 rounded-lg shadow-md hover:bg-orange-600 transition-colors">
            <PenLine size={20} />
            नया रिकॉर्ड बनाएँ
          </Link>
        </div>
      </motion.div>

      {/* Live Counters */}
      <div className="grid grid-cols-3 gap-2 text-center bg-white p-4 rounded-xl shadow-sm border border-brij-gold/30">
        <div>
          <p className="text-xl font-bold text-brij-saffron">{familiesCount.toLocaleString('en-IN')}</p>
          <p className="text-[10px] sm:text-xs text-brij-black/70 font-medium">अब तक दर्ज परिवार</p>
        </div>
        <div className="border-l border-r border-brij-gold/30">
          <p className="text-xl font-bold text-brij-maroon">{visitsToday}</p>
          <p className="text-[10px] sm:text-xs text-brij-black/70 font-medium">आज की यात्राएँ</p>
        </div>
        <div>
          <p className="text-xl font-bold text-brij-green">{generationsCount.toLocaleString('en-IN')}</p>
          <p className="text-[10px] sm:text-xs text-brij-black/70 font-medium">कुल पीढ़ियाँ</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-3">
        <Link href="/profile" className="flex flex-col items-center justify-center bg-white p-4 rounded-xl shadow-sm border border-brij-gold/20 hover:bg-brij-cream/50 transition-colors">
          <BookOpen size={28} className="text-brij-maroon mb-2" />
          <span className="font-semibold text-brij-black">मेरी बही</span>
        </Link>
        <Link href="/profile" className="flex flex-col items-center justify-center bg-white p-4 rounded-xl shadow-sm border border-brij-gold/20 hover:bg-brij-cream/50 transition-colors">
          <Users size={28} className="text-brij-saffron mb-2" />
          <span className="font-semibold text-brij-black">वंश वृक्ष</span>
        </Link>
        <Link href="/certificate" className="flex flex-col items-center justify-center bg-white p-4 rounded-xl shadow-sm border border-brij-gold/20 hover:bg-brij-cream/50 transition-colors">
          <Scroll size={28} className="text-brij-gold mb-2" />
          <span className="font-semibold text-brij-black">प्रमाण पत्र</span>
        </Link>
        <Link href="/guide" className="flex flex-col items-center justify-center bg-white p-4 rounded-xl shadow-sm border border-brij-gold/20 hover:bg-brij-cream/50 transition-colors">
          <Map size={28} className="text-brij-green mb-2" />
          <span className="font-semibold text-brij-black">तीर्थ गाइड</span>
        </Link>
      </div>

      {/* Today's Darshan Info */}
      <div className="bg-brij-maroon text-brij-cream rounded-xl p-4 shadow-md">
        <h3 className="font-bold text-lg mb-3 flex items-center gap-2 border-b-2 border-brij-gold/30 pb-2">
          <span>⚜️</span> आज का दर्शन
        </h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between items-center">
            <span className="text-brij-gold">आज का मुहूर्त:</span>
            <span>प्रातः 07:45 - 09:30</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-brij-gold">आज का मंत्र:</span>
            <span className="font-semibold text-right">ॐ नमो भगवते वासुदेवाय</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-brij-gold">बृज का मौसम:</span>
            <span>☀️ 28°C, सुहावना</span>
          </div>
        </div>
      </div>

      {/* Ticker */}
      <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-200 overflow-hidden">
        <p className="text-xs text-gray-500 font-bold mb-1 uppercase tracking-wider">Live Updates</p>
        <motion.div
          animate={{ x: [300, -1000] }}
          transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
          className="whitespace-nowrap flex gap-8"
        >
          <span className="text-sm font-medium text-brij-black">🔔 शर्मा परिवार, मेरठ ने अभी रिकॉर्ड दर्ज किया</span>
          <span className="text-sm font-medium text-brij-black">🔔 गुप्ता परिवार, जयपुर ने अभी रिकॉर्ड दर्ज किया</span>
          <span className="text-sm font-medium text-brij-black">🔔 सिंह परिवार, पटना ने अभी रिकॉर्ड दर्ज किया</span>
        </motion.div>
      </div>
    </div>
  );
}
