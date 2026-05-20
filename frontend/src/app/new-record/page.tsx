"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bell, CheckCircle2 } from "lucide-react";
import Link from "next/link";

const gotras = ["कश्यप", "भारद्वाज", "शांडिल्य", "वत्स", "गर्ग", "कौशिक", "पाराशर", "अन्य"];
const temples = [
  { id: "banke", name: "बाँके बिहारी मंदिर", icon: "🔱" },
  { id: "prem", name: "प्रेम मंदिर", icon: "🕌" },
  { id: "iskcon", name: "ISKCON मंदिर", icon: "🛕" },
  { id: "nidhivan", name: "निधिवन", icon: "🌊" },
  { id: "keshi", name: "केशीघाट", icon: "⛵" },
  { id: "govardhan", name: "गोवर्धन परिक्रमा", icon: "🏔️" },
  { id: "radharani", name: "राधारानी मंदिर, बरसाना", icon: "🎪" },
  { id: "janmabhoomi", name: "कृष्ण जन्मभूमि, मथुरा", icon: "🔔" },
];

export default function NewRecordPage() {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [familyName, setFamilyName] = useState("");

  const nextStep = () => setStep((p) => Math.min(p + 1, 3));
  const prevStep = () => setStep((p) => Math.max(p - 1, 1));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccess(true);
    }, 1500);
  };

  if (showSuccess) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-brij-black/90 p-4">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-parchment rounded-xl max-w-md w-full p-8 text-center relative border-4 border-brij-gold/50"
        >
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <Bell size={48} className="mx-auto text-brij-gold mb-4" />
            <h2 className="text-3xl font-bold text-brij-maroon mb-4 leading-tight">
              {familyName || "आपका"} परिवार<br/>आज से बृज बही में<br/>अमर हो गया 🔱
            </h2>
            <p className="text-brij-black/70 mb-8 font-medium">
              आपकी पीढ़ियों का इतिहास सुरक्षित है।
            </p>
            <div className="flex flex-col gap-3">
              <Link href="/certificate" className="bg-brij-gold text-brij-maroon font-bold py-3 px-4 rounded-lg shadow-md hover:bg-yellow-400">
                प्रमाण पत्र देखें
              </Link>
              <Link href="/home" className="text-brij-maroon font-semibold underline">
                होम पर लौटें
              </Link>
            </div>
          </motion.div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex flex-col p-4 pb-20 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-brij-maroon text-center mb-6">नया रिकॉर्ड दर्ज करें</h1>

      {/* Progress Bar */}
      <div className="flex justify-between items-center mb-8 relative">
        <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-200 -z-10 -translate-y-1/2"></div>
        <div className="absolute top-1/2 left-0 h-1 bg-brij-saffron -z-10 -translate-y-1/2 transition-all duration-300"
             style={{ width: `${((step - 1) / 2) * 100}%` }}></div>

        {[1, 2, 3].map((s) => (
          <div key={s} className={`flex flex-col items-center gap-1 ${step >= s ? "text-brij-saffron" : "text-gray-400"}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm border-2
              ${step >= s ? "bg-white border-brij-saffron" : "bg-gray-100 border-gray-300"}`}>
              {step > s ? <CheckCircle2 size={16} /> : s}
            </div>
            <span className="text-[10px] sm:text-xs font-semibold">
              {s === 1 ? "परिवार" : s === 2 ? "यात्रा" : "पूर्वज"}
            </span>
          </div>
        ))}
      </div>

      <form onSubmit={step === 3 ? handleSubmit : (e) => { e.preventDefault(); nextStep(); }}
            className="bg-parchment p-6 rounded-xl border border-brij-gold/30 shadow-md">

        <AnimatePresence mode="wait">
          {/* STEP 1: Family Details */}
          {step === 1 && (
            <motion.div key="step1" initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -20, opacity: 0 }} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-brij-maroon mb-1">यात्री का पूरा नाम *</label>
                <input required type="text" value={familyName} onChange={(e) => setFamilyName(e.target.value)}
                       className="w-full border-b-2 border-brij-maroon bg-transparent p-2 outline-none font-medium text-lg focus:border-brij-saffron transition-colors" placeholder="उदा. राम शर्मा" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-brij-maroon mb-1">पिता का नाम *</label>
                  <input required type="text" className="w-full border-b border-brij-maroon/50 bg-transparent p-2 outline-none focus:border-brij-saffron" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-brij-maroon mb-1">माता का नाम</label>
                  <input type="text" className="w-full border-b border-brij-maroon/50 bg-transparent p-2 outline-none focus:border-brij-saffron" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-brij-maroon mb-1">गोत्र *</label>
                  <select required className="w-full border-b border-brij-maroon/50 bg-transparent p-2 outline-none">
                    <option value="">चुनें...</option>
                    {gotras.map(g => <option key={g} value={g}>{g}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-brij-maroon mb-1">शहर/गाँव *</label>
                  <input required type="text" className="w-full border-b border-brij-maroon/50 bg-transparent p-2 outline-none focus:border-brij-saffron" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-brij-maroon mb-1">मोबाइल नंबर *</label>
                <input required type="tel" className="w-full border-b border-brij-maroon/50 bg-transparent p-2 outline-none focus:border-brij-saffron" placeholder="+91" />
              </div>
            </motion.div>
          )}

          {/* STEP 2: Visit Details */}
          {step === 2 && (
            <motion.div key="step2" initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -20, opacity: 0 }} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-brij-maroon mb-2">यात्रा का उद्देश्य</label>
                <select className="w-full border border-brij-maroon/30 rounded-lg bg-white/50 p-3 outline-none">
                  <option>नियमित दर्शन</option>
                  <option>मनोकामना</option>
                  <option>धन्यवाद/मन्नत पूरी हुई</option>
                  <option>पूर्वजों की स्मृति में</option>
                  <option>नई शुरुआत का आशीर्वाद</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-brij-maroon mb-3">मंदिर दर्शन (चुनें)</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {temples.map(t => (
                    <label key={t.id} className="flex items-center gap-3 p-2 rounded border border-brij-gold/30 bg-white/40 hover:bg-white cursor-pointer transition-colors">
                      <input type="checkbox" className="accent-brij-saffron w-4 h-4" />
                      <span className="text-xl">{t.icon}</span>
                      <span className="text-sm font-medium">{t.name}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="flex gap-6">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="accent-brij-saffron w-4 h-4" />
                  <span className="text-sm font-bold text-brij-maroon">क्या परिक्रमा की?</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="accent-brij-saffron w-4 h-4" />
                  <span className="text-sm font-bold text-brij-maroon">यमुना स्नान किया?</span>
                </label>
              </div>
            </motion.div>
          )}

          {/* STEP 3: Ancestors Details */}
          {step === 3 && (
            <motion.div key="step3" initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -20, opacity: 0 }} className="space-y-6">
              <div className="text-center mb-4">
                <h3 className="text-lg font-bold text-brij-maroon">अपने पूर्वजों को इस बही में अमर करें</h3>
                <p className="text-xs text-gray-600 mt-1">इन्हें न जानते हों तो छोड़ सकते हैं — बाद में जोड़ सकते हैं</p>
              </div>

              {/* Ancestor Cards */}
              {[
                { title: "परदादा जी", emoji: "👴" },
                { title: "दादा जी", emoji: "🧓" },
                { title: "पिता जी", emoji: "👨" }
              ].map((ancestor, i) => (
                <div key={i} className="border border-brij-gold/50 rounded-lg p-4 bg-white/40 relative">
                  <div className="absolute -top-3 left-4 bg-parchment px-2 font-bold text-brij-maroon text-sm flex gap-1 items-center">
                    {ancestor.emoji} {ancestor.title}
                  </div>
                  <div className="grid grid-cols-2 gap-4 mt-2">
                    <div>
                      <label className="block text-xs text-gray-500 mb-1">नाम</label>
                      <input type="text" className="w-full border-b border-gray-300 bg-transparent p-1 outline-none text-sm focus:border-brij-saffron" />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-500 mb-1">पिछली यात्रा (वर्ष)</label>
                      <input type="text" placeholder="उदा. 1970" className="w-full border-b border-gray-300 bg-transparent p-1 outline-none text-sm focus:border-brij-saffron" />
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Form Actions */}
        <div className="mt-8 flex gap-3">
          {step > 1 && (
            <button type="button" onClick={prevStep} className="px-4 py-3 rounded-lg font-bold text-brij-maroon border border-brij-maroon hover:bg-brij-maroon/5 transition-colors">
              पीछे जाएँ
            </button>
          )}
          <button type="submit" disabled={isSubmitting} className="flex-1 bg-brij-saffron text-white font-bold py-3 rounded-lg shadow-md hover:bg-orange-600 transition-colors flex justify-center items-center">
            {isSubmitting ? "सुरक्षित किया जा रहा है..." : step < 3 ? "आगे बढ़ें" : "🙏 बृज बही में दर्ज करें"}
          </button>
        </div>
      </form>
    </div>
  );
}
