"use client";

import { motion } from "framer-motion";
import { Download, Share2, Printer, CheckCircle } from "lucide-react";

export default function CertificatePage() {
  return (
    <div className="flex flex-col p-4 space-y-6 pb-20 items-center">
      <h1 className="text-2xl font-bold text-brij-maroon self-start">प्रमाण पत्र</h1>

      {/* Certificate Preview */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-full max-w-md bg-[#FFFBEA] p-2 rounded-lg shadow-2xl relative"
        style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'100\' height=\'100\' viewBox=\'0 0 100 100\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.8\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100\' height=\'100\' filter=\'url(%23noise)\' opacity=\'0.05\'/%3E%3C/svg%3E")'
        }}
      >
        <div className="border-[6px] border-double border-[#D4AF37] p-6 text-center relative h-full flex flex-col items-center justify-between min-h-[500px]">

          {/* Top Corner Ornaments */}
          <div className="absolute top-2 left-2 text-[#D4AF37] opacity-60">⚜️</div>
          <div className="absolute top-2 right-2 text-[#D4AF37] opacity-60">⚜️</div>

          <div>
            <div className="text-4xl mb-2">🔱</div>
            <h2 className="text-3xl font-bold text-[#8B0000] mb-1 tracking-wider" style={{ fontFamily: 'var(--font-devanagari)' }}>बृज बही</h2>
            <div className="h-0.5 w-32 bg-[#D4AF37] mx-auto mb-4"></div>
            <h3 className="text-xl font-bold text-gray-800 mb-8">तीर्थ यात्रा प्रमाण पत्र</h3>

            <p className="text-gray-600 font-medium mb-4 text-sm leading-relaxed">
              यह प्रमाणित किया जाता है कि
            </p>

            <p className="text-2xl font-bold text-[#8B0000] mb-2">श्री राम शर्मा</p>
            <p className="text-sm font-bold text-gray-700 mb-6">सपरिवार (6 सदस्य)</p>

            <p className="text-gray-600 font-medium mb-6 text-sm leading-relaxed max-w-[250px] mx-auto">
              ने <span className="font-bold text-gray-800 border-b border-gray-400 border-dashed pb-0.5">20 मई 2026</span> को वृंदावन धाम में श्रद्धापूर्वक दर्शन किए।
            </p>

            <div className="grid grid-cols-2 gap-4 text-left text-xs bg-white/40 p-3 rounded border border-[#D4AF37]/30 mb-8 w-full">
              <div><span className="text-gray-500 font-bold block mb-0.5">गोत्र:</span> <span className="font-bold text-gray-800">कश्यप</span></div>
              <div><span className="text-gray-500 font-bold block mb-0.5">मंदिर:</span> <span className="font-bold text-gray-800">बाँके बिहारी, प्रेम मंदिर</span></div>
              <div><span className="text-gray-500 font-bold block mb-0.5">कुल यात्राएँ:</span> <span className="font-bold text-[#8B0000]">4 बार</span></div>
              <div><span className="text-gray-500 font-bold block mb-0.5">प्रथम यात्रा:</span> <span className="font-bold text-gray-800">1952</span></div>
            </div>
          </div>

          <div className="flex justify-between items-end w-full px-4 relative mt-auto">
            <div className="w-16 h-16 bg-white border-2 border-gray-300 p-1 flex items-center justify-center text-[8px] text-gray-400 text-center">
              QR<br/>CODE
            </div>

            <div className="absolute left-1/2 -translate-x-1/2 bottom-2 text-center w-full">
               <p className="text-[#8B0000] font-bold text-lg italic">&quot;राधे राधे 🙏&quot;</p>
            </div>

            <div className="w-16 h-16 border-2 border-[#D4AF37] rounded-full flex flex-col items-center justify-center text-[8px] text-[#D4AF37] font-bold text-center bg-[#FFFBEA]/80 shadow-inner rotate-12">
              <span>Braj Bahi</span>
              <span className="text-xs">🔱</span>
              <span>Verified</span>
            </div>
          </div>

          {/* Bottom Corner Ornaments */}
          <div className="absolute bottom-2 left-2 text-[#D4AF37] opacity-60">⚜️</div>
          <div className="absolute bottom-2 right-2 text-[#D4AF37] opacity-60">⚜️</div>

        </div>
      </motion.div>

      {/* Action Buttons */}
      <div className="w-full max-w-md grid grid-cols-3 gap-2">
        <button className="flex flex-col items-center justify-center gap-1 bg-white border border-gray-200 p-3 rounded-lg text-brij-black hover:bg-gray-50 font-semibold shadow-sm text-sm">
          <Download size={20} className="text-brij-saffron" />
          PDF Download
        </button>
        <button className="flex flex-col items-center justify-center gap-1 bg-white border border-gray-200 p-3 rounded-lg text-brij-black hover:bg-gray-50 font-semibold shadow-sm text-sm">
          <Share2 size={20} className="text-green-600" />
          WhatsApp
        </button>
        <button className="flex flex-col items-center justify-center gap-1 bg-white border border-gray-200 p-3 rounded-lg text-brij-black hover:bg-gray-50 font-semibold shadow-sm text-sm">
          <Printer size={20} className="text-blue-600" />
          Print
        </button>
      </div>

      {/* Premium Upgrade */}
      <div className="w-full max-w-md bg-gradient-to-r from-brij-black to-gray-800 text-white p-5 rounded-xl shadow-lg border border-brij-gold/50 relative overflow-hidden mt-4">
        <div className="absolute -right-4 -top-4 text-brij-gold/20">
          <span className="text-8xl">✨</span>
        </div>
        <div className="relative z-10">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-lg font-bold text-brij-gold flex items-center gap-2">
              Premium Certificate
            </h3>
            <span className="bg-brij-gold text-brij-black text-xs font-bold px-2 py-1 rounded">₹199</span>
          </div>
          <ul className="text-sm space-y-2 mb-4 text-gray-300">
            <li className="flex items-center gap-2"><CheckCircle size={14} className="text-brij-gold" /> Gold foil effect design</li>
            <li className="flex items-center gap-2"><CheckCircle size={14} className="text-brij-gold" /> Larger printable format</li>
            <li className="flex items-center gap-2"><CheckCircle size={14} className="text-brij-gold" /> Visual family tree included</li>
          </ul>
          <button className="w-full bg-brij-gold text-brij-black font-bold py-2 rounded shadow hover:bg-yellow-500 transition-colors">
            Upgrade Now
          </button>
        </div>
      </div>
    </div>
  );
}
