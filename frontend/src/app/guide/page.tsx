"use client";

import { MapPin, Clock, Calendar, Info, Map, Phone, Navigation } from "lucide-react";
import { useState } from "react";

export default function GuidePage() {
  const [activeTab, setActiveTab] = useState("मंदिर");

  const tabs = ["मंदिर", "परिक्रमा", "मुहूर्त", "सेवाएँ"];

  return (
    <div className="flex flex-col p-4 space-y-6 pb-20 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-brij-maroon mb-2">तीर्थ गाइड</h1>

      {/* Tabs */}
      <div className="flex border-b border-brij-gold/30 mb-2 overflow-x-auto scrollbar-hide">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-3 font-bold whitespace-nowrap transition-colors relative ${
              activeTab === tab ? "text-brij-saffron" : "text-gray-500"
            }`}
          >
            {tab}
            {activeTab === tab && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-brij-saffron" />
            )}
          </button>
        ))}
      </div>

      {/* Tab Contents */}
      {activeTab === "मंदिर" && (
        <div className="space-y-4">
          <div className="bg-white rounded-xl overflow-hidden shadow-md border border-gray-200">
            <div className="h-32 bg-orange-100 flex items-center justify-center relative">
               <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml,%3Csvg width=\'20\' height=\'20\' viewBox=\'0 0 20 20\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M0 0h20v20H0V0zm10 17L3 10l7-7 7 7-7 7z\' fill=\'%23f97316\' fill-opacity=\'1\' fill-rule=\'evenodd\'/%3E%3C/svg%3E')]"></div>
               <span className="text-5xl relative z-10 drop-shadow-md">🔱</span>
            </div>
            <div className="p-4">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-bold text-brij-maroon">श्री बाँके बिहारी मंदिर</h3>
                <span className="bg-green-100 text-green-800 text-xs font-bold px-2 py-1 rounded">खुला है</span>
              </div>
              <p className="text-sm text-gray-600 mb-4">वृंदावन का सबसे प्रसिद्ध मंदिर, जहाँ भगवान कृष्ण बाल रूप में विराजमान हैं।</p>

              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-gray-700"><Clock size={16} className="text-brij-saffron"/> <strong>दर्शन:</strong> 07:45 AM - 12:00 PM, 05:30 PM - 09:30 PM</div>
                <div className="flex items-center gap-2 text-gray-700"><Info size={16} className="text-brij-saffron"/> <strong>क्या अर्पण करें:</strong> गुलाब के फूल, पेड़े</div>
                <div className="flex items-center gap-2 text-gray-700"><MapPin size={16} className="text-brij-saffron"/> <strong>कैसे पहुँचें:</strong> विद्यापीठ चौराहा से ई-रिक्शा</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl overflow-hidden shadow-md border border-gray-200">
            <div className="h-32 bg-pink-50 flex items-center justify-center relative">
               <span className="text-5xl relative z-10 drop-shadow-md">🕌</span>
            </div>
            <div className="p-4">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-bold text-brij-maroon">प्रेम मंदिर</h3>
                <span className="bg-green-100 text-green-800 text-xs font-bold px-2 py-1 rounded">खुला है</span>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-gray-700"><Clock size={16} className="text-brij-saffron"/> <strong>दर्शन:</strong> 05:30 AM - 12:00 PM, 04:30 PM - 08:30 PM</div>
                <div className="flex items-center gap-2 text-gray-700"><Info size={16} className="text-brij-saffron"/> <strong>विशेष:</strong> शाम की लाइटिंग (07:00 PM)</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === "परिक्रमा" && (
        <div className="space-y-4">
          <div className="bg-parchment border-2 border-brij-gold/50 rounded-xl p-5 shadow-sm">
            <h3 className="text-lg font-bold text-brij-maroon flex items-center gap-2 mb-2">
              <Map size={20} /> गोवर्धन परिक्रमा (21 km)
            </h3>
            <p className="text-sm text-gray-700 mb-4">गिरिराज जी की परिक्रमा का विशेष महत्व है। पूर्ण परिक्रमा में लगभग 5-6 घंटे लगते हैं।</p>

            <div className="relative pl-6 border-l-2 border-brij-saffron/30 space-y-4 text-sm font-medium">
              <div className="relative">
                <div className="absolute -left-[31px] bg-brij-saffron w-4 h-4 rounded-full border-2 border-white"></div>
                <p className="text-brij-maroon font-bold">दानघाटी मंदिर (शुरुआत)</p>
              </div>
              <div className="relative">
                <div className="absolute -left-[31px] bg-white w-4 h-4 rounded-full border-2 border-brij-saffron"></div>
                <p>पूछरी का लौठा</p>
              </div>
              <div className="relative">
                <div className="absolute -left-[31px] bg-white w-4 h-4 rounded-full border-2 border-brij-saffron"></div>
                <p>जतीपुरा (मुखारविंद)</p>
              </div>
              <div className="relative">
                <div className="absolute -left-[31px] bg-white w-4 h-4 rounded-full border-2 border-brij-saffron"></div>
                <p>राधाकुंड - श्यामकुंड</p>
              </div>
              <div className="relative">
                <div className="absolute -left-[31px] bg-brij-saffron w-4 h-4 rounded-full border-2 border-white"></div>
                <p className="text-brij-maroon font-bold">मानसी गंगा (समापन)</p>
              </div>
            </div>

            <button className="mt-6 w-full flex items-center justify-center gap-2 bg-white border border-brij-maroon text-brij-maroon font-bold py-2 rounded-lg">
              <Navigation size={18} /> Map खोलें
            </button>
          </div>
        </div>
      )}

      {activeTab === "मुहूर्त" && (
        <div className="space-y-4">
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-100">
              <div className="flex items-center gap-2 text-brij-maroon font-bold">
                <Calendar size={20} /> <span>आज का पंचांग</span>
              </div>
              <span className="text-sm font-bold text-gray-500">20 मई 2026</span>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between p-2 bg-green-50 rounded">
                <span className="font-bold text-gray-700">शुभ मुहूर्त (दर्शन)</span>
                <span className="text-green-700 font-bold">07:30 AM - 09:00 AM</span>
              </div>
              <div className="flex justify-between p-2 bg-red-50 rounded">
                <span className="font-bold text-gray-700">राहुकाल (बचें)</span>
                <span className="text-red-700 font-bold">03:00 PM - 04:30 PM</span>
              </div>
              <div className="flex justify-between p-2 bg-blue-50 rounded">
                <span className="font-bold text-gray-700">संध्या आरती</span>
                <span className="text-blue-700 font-bold">06:45 PM</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === "सेवाएँ" && (
        <div className="space-y-4">
           <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
             <h3 className="font-bold text-brij-maroon mb-3 border-b pb-2">आपातकालीन संपर्क</h3>
             <div className="space-y-3 text-sm">
               <a href="tel:112" className="flex items-center justify-between p-2 bg-gray-50 rounded hover:bg-gray-100">
                 <span className="flex items-center gap-2 font-bold text-gray-700"><Phone size={16}/> पुलिस (Police)</span>
                 <span className="text-brij-saffron font-bold">112</span>
               </a>
               <a href="tel:108" className="flex items-center justify-between p-2 bg-gray-50 rounded hover:bg-gray-100">
                 <span className="flex items-center gap-2 font-bold text-gray-700"><Phone size={16}/> एम्बुलेंस (Ambulance)</span>
                 <span className="text-brij-saffron font-bold">108</span>
               </a>
             </div>
           </div>
        </div>
      )}

    </div>
  );
}
