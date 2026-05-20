"use client";

import { motion } from "framer-motion";
import { Share2, PenLine, Scroll, MapPin, Map } from "lucide-react";
import Link from "next/link";

export default function ProfilePage() {
  return (
    <div className="flex flex-col p-4 space-y-6 pb-20 max-w-2xl mx-auto">

      {/* Family Identity Card */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-parchment border-2 border-brij-gold rounded-xl p-6 shadow-lg relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-brij-gold opacity-10 rounded-bl-full pointer-events-none"></div>

        <div className="text-center mb-4 border-b border-brij-gold/30 pb-4">
          <span className="text-2xl block mb-1">🔱</span>
          <h2 className="text-xl font-bold text-brij-maroon">बृज बही</h2>
          <h1 className="text-3xl font-bold text-brij-black mt-2">शर्मा परिवार</h1>
        </div>

        <div className="grid grid-cols-2 gap-y-3 text-sm mb-6">
          <div><span className="text-gray-500 font-bold block">गोत्र</span><span className="font-semibold text-lg text-brij-maroon">कश्यप</span></div>
          <div><span className="text-gray-500 font-bold block">कुलदेवता</span><span className="font-semibold text-lg text-brij-maroon">श्री राम</span></div>
          <div className="col-span-2"><span className="text-gray-500 font-bold block">मूल स्थान</span><span className="font-semibold text-lg flex items-center gap-1"><MapPin size={16}/> मेरठ, उत्तर प्रदेश</span></div>
        </div>

        <div className="bg-white/50 rounded-lg p-3 border border-brij-gold/30 flex justify-between items-center">
          <div>
            <span className="text-gray-500 font-bold block text-xs">वृंदावन यात्राएँ</span>
            <span className="font-bold text-xl text-brij-saffron">4 बार</span>
          </div>
          <div className="text-right">
            <span className="text-gray-500 font-bold block text-xs">पहली यात्रा</span>
            <span className="font-bold text-lg">1952</span>
          </div>
          <div className="text-right">
            <span className="text-gray-500 font-bold block text-xs">अंतिम यात्रा</span>
            <span className="font-bold text-lg text-green-700">आज</span>
          </div>
        </div>
      </motion.div>

      {/* Action Buttons */}
      <div className="flex gap-2 overflow-x-auto scrollbar-hide py-1">
        <Link href="/certificate" className="flex items-center gap-2 bg-brij-gold text-brij-maroon font-bold px-4 py-2 rounded-lg whitespace-nowrap shadow-sm">
          <Scroll size={18} /> प्रमाण पत्र
        </Link>
        <button className="flex items-center gap-2 bg-white border border-gray-300 text-brij-black font-bold px-4 py-2 rounded-lg whitespace-nowrap shadow-sm">
          <Share2 size={18} /> Share
        </button>
        <Link href="/new-record" className="flex items-center gap-2 bg-white border border-gray-300 text-brij-black font-bold px-4 py-2 rounded-lg whitespace-nowrap shadow-sm">
          <PenLine size={18} /> + यात्रा जोड़ें
        </Link>
      </div>

      {/* Vanshaavali (Family Tree) */}
      <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-200">
        <h3 className="text-lg font-bold text-brij-maroon mb-6 flex items-center gap-2 border-b pb-2">
          <span>🌳</span> वंशावली
        </h3>

        <div className="flex flex-col items-center relative">
          <div className="absolute top-0 bottom-10 left-1/2 w-0.5 bg-brij-gold -translate-x-1/2 z-0"></div>

          {[
            { name: "परदादा जी", year: "1952", emoji: "👴" },
            { name: "दादा जी", year: "1971", emoji: "🧓" },
            { name: "पिता जी", year: "1998", emoji: "👨" },
            { name: "आप (राम)", year: "2026", emoji: "👤", current: true }
          ].map((node, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.2 }}
              className="relative z-10 flex flex-col items-center mb-6 last:mb-0"
            >
              <div className={`w-14 h-14 rounded-full flex items-center justify-center text-2xl border-4 shadow-md bg-white
                ${node.current ? "border-brij-saffron" : "border-brij-gold"}`}>
                {node.emoji}
              </div>
              <div className="bg-parchment mt-2 px-3 py-1 rounded-md text-sm font-bold border border-brij-gold/30 text-center shadow-sm">
                {node.name} <span className="block text-xs text-brij-saffron">{node.year}</span>
              </div>
            </motion.div>
          ))}

          <button className="relative z-10 mt-6 w-10 h-10 rounded-full bg-gray-100 border-2 border-dashed border-gray-400 flex items-center justify-center text-gray-500 hover:bg-gray-200 transition-colors">
            +
          </button>
          <span className="text-xs text-gray-500 font-bold mt-1">संतान जोड़ें</span>
        </div>
      </div>

      {/* Visit History Timeline */}
      <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-200">
        <h3 className="text-lg font-bold text-brij-maroon mb-6 flex items-center gap-2 border-b pb-2">
          <HistoryIcon /> यात्रा इतिहास
        </h3>

        <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-300 before:to-transparent">
          {[
            { year: "2026", title: "आप + परिवार (6 लोग)", details: "बाँके बिहारी, प्रेम मंदिर" },
            { year: "1998", title: "पिताजी (3 लोग)", details: "परिक्रमा + दर्शन" },
            { year: "1971", title: "दादाजी (पदयात्रा)", details: "गोवर्धन परिक्रमा" },
            { year: "1952", title: "परदादाजी", details: "प्रथम यात्रा दर्ज" }
          ].map((visit, i) => (
            <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-brij-cream text-brij-saffron shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 font-bold text-sm">
                {visit.year.slice(2)}&apos;
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-parchment p-4 rounded-xl border border-brij-gold/30 shadow-sm">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="font-bold text-brij-maroon">{visit.title}</h4>
                  <span className="text-xs font-bold text-brij-saffron bg-white px-2 py-1 rounded">{visit.year}</span>
                </div>
                <p className="text-sm text-gray-600 font-medium flex items-center gap-1">
                  <Map size={14} className="text-brij-saffron" /> {visit.details}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

function HistoryIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/></svg>
  )
}
