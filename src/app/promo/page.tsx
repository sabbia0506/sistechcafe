"use client";

import { useState, useEffect } from "react";
import SectionWrapper from "@/components/SectionWrapper";
import Toast from "@/components/Toast";
import { FaCopy, FaTag, FaClock } from "react-icons/fa";

interface Promo { id:number; title:string; desc:string; discount:string; code:string; validUntil:string; img:string; }

const promos: Promo[] = [
  { id:1, title:"First Sip Free", desc:"New here? Get 50% off your very first drink order. Welcome to the Sistech family!", discount:"50% OFF", code:"FIRSTSIP50", validUntil:"2026-07-31",
    img:"https://i.pinimg.com/736x/fa/3e/b7/fa3eb73c1b8ea6aad24086068ef4e84f.jpg" },
  { id:2, title:"Study Buddy Bundle", desc:"Bring a friend and grab 2 drinks + 1 pastry at a special bundled price.", discount:"Rp 75.000", code:"STUDYBUDDY", validUntil:"2026-08-15",
    img:"https://i.pinimg.com/736x/22/e5/93/22e593506035b3cf7ef490a30fa02c02.jpg" },
  { id:3, title:"Weekend Brunch Deal", desc:"Every Saturday and Sunday, enjoy any food + any drink for just Rp 60.000.", discount:"SAVE 30%", code:"BRUNCHTIME", validUntil:"2026-09-01",
    img:"https://i.pinimg.com/736x/8e/5d/dc/8e5ddc328bcf22c5a53cf45be3f19759.jpg" },
  { id:4, title:"Mahasiswa UI Day", desc:"Tunjukkan KTM Universitas Indonesia kamu dan dapatkan diskon 25% untuk semua menu. Khusus Mahasiswa Universitas Indonesia!", discount:"25% OFF", code:"KTMUI25", validUntil:"2026-08-17",
    img:"https://i.pinimg.com/736x/23/31/3f/23313f7863bc46d5d337fe201e616b6e.jpg" },
];

function CountdownTimer({ targetDate }: { targetDate: string }) {
  const [timeLeft, setTimeLeft] = useState({ days:0, hours:0, mins:0 });
  useEffect(() => {
    const calc = () => {
      const diff = new Date(targetDate).getTime() - Date.now();
      if (diff <= 0) return { days:0, hours:0, mins:0 };
      return { days:Math.floor(diff/(1000*60*60*24)), hours:Math.floor((diff/(1000*60*60))%24), mins:Math.floor((diff/(1000*60))%60) };
    };
    setTimeLeft(calc());
    const interval = setInterval(() => setTimeLeft(calc()), 60000);
    return () => clearInterval(interval);
  }, [targetDate]);
  return (
    <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400 mt-2">
      <FaClock size={10} /><span>{timeLeft.days}d {timeLeft.hours}h left</span>
    </div>
  );
}

export default function PromoPage() {
  const [copiedId, setCopiedId] = useState<number|null>(null);
  const [showToast, setShowToast] = useState(false);
  const handleCopy = (code: string, id: number) => {
    navigator.clipboard.writeText(code).then(() => { setCopiedId(id); setShowToast(true); setTimeout(() => setCopiedId(null), 2000); });
  };

  return (
    <div className="pt-16">
      <Toast message="Promo code copied!" show={showToast} onClose={() => setShowToast(false)} />
      <section className="bg-pink-soft dark:bg-gray-800 py-16 px-6 text-center">
        <div className="page-enter">
          <h1 className="text-4xl md:text-5xl font-black text-gray-800 dark:text-white"><span className="text-pink-main">Promo</span> For You</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-3 max-w-md mx-auto">Limited-time deals your wallet will love</p>
        </div>
      </section>
      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
          {promos.map((promo, i) => (
            <SectionWrapper key={promo.id} delay={i * 120}>
              <div className="promo-card bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-700">
                <div className="w-full overflow-hidden bg-pink-soft dark:bg-gray-700">
                  <img src={promo.img} alt={promo.title} className="w-full h-auto object-contain" />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-bold text-gray-800 dark:text-white">{promo.title}</h3>
                    <span className="bg-pink-main text-white text-xs font-bold px-3 py-1 rounded-md">{promo.discount}</span>
                  </div>
                  <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-3">{promo.desc}</p>
                  <CountdownTimer targetDate={promo.validUntil} />
                  <div className="mt-4 flex items-center gap-3">
                    <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-700 rounded-lg px-4 py-2">
                      <FaTag className="text-pink-main text-xs" />
                      <code className="text-sm font-bold text-gray-700 dark:text-gray-200">{promo.code}</code>
                    </div>
                    <button onClick={() => handleCopy(promo.code, promo.id)}
                      className={`text-xs font-bold px-4 py-2 rounded-lg transition-all ${copiedId === promo.id ? "bg-green-100 text-green-700" : "bg-pink-main text-white hover:bg-pink-dark"}`}>
                      <FaCopy className="inline mr-1" size={12} />{copiedId === promo.id ? "Copied!" : "Copy"}
                    </button>
                  </div>
                </div>
              </div>
            </SectionWrapper>
          ))}
        </div>
      </section>
    </div>
  );
}
