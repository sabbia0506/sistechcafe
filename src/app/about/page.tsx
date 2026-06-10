"use client";

import { useState, useCallback } from "react";
import SectionWrapper from "@/components/SectionWrapper";
import StarRating from "@/components/StarRating";
import Toast from "@/components/Toast";
import { FaQuoteLeft, FaMapMarkerAlt } from "react-icons/fa";

interface Review { id:number; name:string; rating:number; text:string; date:string; }
const initialReviews: Review[] = [
  { id:1, name:"Bahlil", rating:5, text:"Best coffee in Depok! Love the atmosphere and the baristas are so friendly.", date:"2 weeks ago" },
  { id:2, name:"Ruben Onsu", rating:4, text:"The croissant was amazing. Love the women-led concept. Will come back!", date:"1 month ago" },
  { id:3, name:"Aloyy", rating:5, text:"Perfect spot for study sessions. Great wifi and even better coffee.", date:"1 month ago" },
  { id:4, name:"Guraisu", rating:4, text:"The Pour Over was incredibly smooth. Highly recommended!", date:"3 weeks ago" },
];

export default function AboutPage() {
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [newReview, setNewReview] = useState({ name:"", text:"", rating:0 });
  const [showToast, setShowToast] = useState(false);
  const [showFasilkomDetail, setShowFasilkomDetail] = useState(false);
  const handleCloseToast = useCallback(() => setShowToast(false), []);

  const handleSubmitReview = () => {
    if (!newReview.name.trim() || !newReview.text.trim() || newReview.rating === 0) return;
    setReviews([{ id:reviews.length+1, ...newReview, date:"Just now" }, ...reviews]);
    setNewReview({ name:"", text:"", rating:0 });
    setShowToast(true);
  };

  return (
    <div className="pt-16">
      <Toast message="Thank you for your review!" show={showToast} onClose={handleCloseToast} />

      <section className="bg-pink-soft dark:bg-gray-800 py-16 px-6 text-center">
        <div className="page-enter">
          <h1 className="text-4xl md:text-5xl font-black text-gray-800 dark:text-white">About <span className="text-pink-main">Us</span></h1>
          <p className="text-gray-500 dark:text-gray-400 mt-3 max-w-lg mx-auto">The story and the mission behind every cup.</p>
        </div>
      </section>

      {/* our story - rewritten */}
      <section className="py-20 px-6 bg-pink-cream dark:bg-gray-900">
        <div className="max-w-5xl mx-auto">
          <SectionWrapper>
            <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl overflow-hidden">
              <div className="grid md:grid-cols-2">
                <div className="bg-pink-main/5 dark:bg-pink-main/10 p-10 flex items-center justify-center">
                  <div className="text-center">
                    <h2 className="font-black text-4xl text-pink-main italic mb-2" style={{ fontFamily:"Georgia, serif" }}>Our Story</h2>
                    <div className="w-20 h-1 bg-pink-main mx-auto rounded-full" />
                  </div>
                </div>
                <div className="p-10 space-y-4">
                  <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                    Sistech Cafe was born from the initiative of extraordinary women at RISTEK Fasilkom UI, an organization that serves as a Tech Talent Incubator and IT Products & Projects Accelerator.
                  </p>
                  <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                    SISTECH (Sisters in Tech) is a program under RISTEK UI, fully run by women. From this program, the idea of Sistech Cafe emerged, a coffee shop that carries the spirit of women empowerment and self-built technology.
                  </p>
                  <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                    Moving forward, Sistech Cafe will focus on delivering quality coffee from the finest Indonesian coffee beans across the archipelago. Not just serving coffee, but also creating our own technology to support cafe operations independently, staying true to the DNA of RISTEK UI.
                  </p>
                </div>
              </div>
            </div>
          </SectionWrapper>
        </div>
      </section>

      {/* 3D location map */}
      <section className="py-20 px-6 bg-white dark:bg-gray-900">
        <div className="max-w-4xl mx-auto">
          <SectionWrapper>
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-gray-800 dark:text-white">Find Us Here</h2>
              <p className="text-gray-500 dark:text-gray-400 mt-2 flex items-center justify-center gap-2">
                <FaMapMarkerAlt className="text-pink-main" /> Fasilkom, Universitas Indonesia, Depok
              </p>
              <p className="text-pink-main text-sm mt-1 font-medium">Click Fasilkom building for detail</p>
            </div>
          </SectionWrapper>

          <SectionWrapper delay={200}>
            <div className="perspective-container flex justify-center">
              <div className="isometric w-80 h-80 relative">
                <div className="absolute inset-0 bg-gradient-to-br from-green-200 to-green-300 rounded-lg shadow-inner" />
                <div className="absolute top-[45%] left-0 right-0 h-8 bg-gray-400/50 rounded-sm" />
                <div className="absolute left-[45%] top-0 bottom-0 w-8 bg-gray-400/50 rounded-sm" />

                {/* Fasilkom - clickable */}
                <div onClick={() => setShowFasilkomDetail(!showFasilkomDetail)}
                  className="building-3d absolute top-[10%] left-[10%] w-28 h-20 bg-pink-main rounded-sm shadow-lg cursor-pointer group hover:brightness-110" style={{ transform:"translateZ(30px)" }}>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-white text-[10px] font-bold text-center leading-tight">FASILKOM<br/>UI</span>
                  </div>
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-pink-main text-white text-[8px] font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">Click for detail!</div>
                </div>

                <div className="building-3d absolute top-[10%] right-[10%] w-20 h-16 bg-blue-400 rounded-sm shadow-md" style={{ transform:"translateZ(20px)" }}>
                  <span className="text-white text-[8px] font-bold absolute inset-0 flex items-center justify-center">FMIPA</span>
                </div>
                <div className="building-3d absolute bottom-[15%] left-[10%] w-24 h-14 bg-yellow-400 rounded-sm shadow-md" style={{ transform:"translateZ(15px)" }}>
                  <span className="text-white text-[8px] font-bold absolute inset-0 flex items-center justify-center">FIK</span>
                </div>
                <div className="building-3d absolute bottom-[15%] right-[10%] w-20 h-16 bg-purple-400 rounded-sm shadow-md" style={{ transform:"translateZ(25px)" }}>
                  <span className="text-white text-[8px] font-bold absolute inset-0 flex items-center justify-center">FARMASI</span>
                </div>

                {[{t:"5%",l:"55%"},{t:"60%",l:"55%"},{t:"30%",l:"75%"},{t:"70%",l:"25%"}].map((p,i) => (
                  <div key={i} className="absolute w-4 h-4 bg-green-500 rounded-full shadow-sm" style={{ top:p.t, left:p.l, transform:"translateZ(10px)" }} />
                ))}
                <div className="absolute top-[5%] left-[18%] animate-bounce-soft" style={{ transform:"translateZ(50px)" }}>
                  <FaMapMarkerAlt className="text-red-500 text-xl drop-shadow-lg" />
                </div>
              </div>
            </div>

            {/* Fasilkom detail popup */}
            {showFasilkomDetail && (
              <div className="mt-8 bg-pink-soft dark:bg-gray-800 rounded-2xl p-6 border-2 border-pink-main/20 animate-scale-in">
                <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-3">Fasilkom UI - Detail Lokasi Sistech Cafe</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">Sistech Cafe terletak di area Fasilkom UI, tepatnya <strong>di antara Taman Catur dan Taman Gizi</strong>.</p>
                    <div className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
                      <p> - Gedung Fasilkom UI (Gedung Baru & Lama)</p>
                      <p> - Taman Catur (sebelah kanan cafe)</p>
                      <p> - Taman Gizi (sebelah kiri cafe)</p>
                      <p> - Buka: Senin-Jumat, 08.00 - 17.00 WIB</p>
                      <p> - Jl. Margonda Raya, Pondok Cina, Depok</p>
                    </div>
                  </div>
                  <div className="bg-white dark:bg-gray-700 rounded-xl p-4">
                    <div className="text-center text-xs font-bold text-gray-400 dark:text-gray-300 mb-2">Mini Floor Plan</div>
                    <div className="relative h-40 bg-green-100 dark:bg-green-900/30 rounded-lg overflow-hidden">
                      <div className="absolute top-2 left-2 right-2 h-10 bg-gray-300 dark:bg-gray-600 rounded text-[8px] font-bold flex items-center justify-center text-gray-600 dark:text-gray-200">GEDUNG FASILKOM UI</div>
                      <div className="absolute top-16 left-4 w-14 h-8 bg-green-400 rounded text-[7px] font-bold flex items-center justify-center text-white">Taman<br/>Gizi</div>
                      <div className="absolute top-16 left-1/2 -translate-x-1/2 w-16 h-10 bg-pink-main rounded text-[7px] font-bold flex items-center justify-center text-white border-2 border-white animate-pulse_glow">SISTECH<br/>CAFE</div>
                      <div className="absolute top-16 right-4 w-14 h-8 bg-green-400 rounded text-[7px] font-bold flex items-center justify-center text-white">Taman<br/>Catur</div>
                      <div className="absolute bottom-2 left-2 right-2 h-6 bg-gray-300 dark:bg-gray-600 rounded text-[7px] font-bold flex items-center justify-center text-gray-500 dark:text-gray-300">JALAN / KORIDOR</div>
                    </div>
                  </div>
                </div>
                <button onClick={() => setShowFasilkomDetail(false)} className="mt-4 text-pink-main text-sm font-bold hover:underline">Close Detail</button>
              </div>
            )}
            <p className="text-center text-gray-400 text-xs mt-4">Interactive 3D Campus Map</p>
          </SectionWrapper>
        </div>
      </section>

      {/* reviews */}
      <section className="py-20 px-6 bg-pink-soft dark:bg-gray-800">
        <div className="max-w-5xl mx-auto">
          <SectionWrapper>
            <h2 className="text-3xl font-bold text-center text-gray-800 dark:text-white mb-14">What Our Guests Say</h2>
          </SectionWrapper>
          <div className="grid md:grid-cols-2 gap-6 mb-14">
            {reviews.map((review, i) => (
              <SectionWrapper key={review.id} delay={i*100}>
                <div className="review-card bg-white dark:bg-gray-700 rounded-2xl p-6 border border-gray-100 dark:border-gray-600 shadow-sm">
                  <FaQuoteLeft className="text-pink-main/20 text-xl mb-3" />
                  <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-4">{review.text}</p>
                  <div className="flex items-center justify-between">
                    <div><p className="font-bold text-gray-800 dark:text-white text-sm">{review.name}</p><p className="text-gray-400 text-xs">{review.date}</p></div>
                    <StarRating rating={review.rating} readonly size={14} />
                  </div>
                </div>
              </SectionWrapper>
            ))}
          </div>
          <SectionWrapper>
            <div className="max-w-lg mx-auto bg-white dark:bg-gray-700 rounded-2xl p-8 border border-gray-100 dark:border-gray-600 shadow-sm">
              <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-6 text-center">Leave a Review</h3>
              <div className="space-y-4">
                <div><label className="block text-sm font-bold text-gray-600 dark:text-gray-300 mb-1">Your Name</label>
                  <input type="text" value={newReview.name} onChange={(e) => setNewReview({...newReview, name:e.target.value})}
                    placeholder="e.g. Rina A." className="w-full px-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-500 dark:bg-gray-600 dark:text-white text-sm focus:outline-none focus:border-pink-main" /></div>
                <div><label className="block text-sm font-bold text-gray-600 dark:text-gray-300 mb-2">Rating</label>
                  <StarRating rating={newReview.rating} onRate={(r) => setNewReview({...newReview, rating:r})} size={28} /></div>
                <div><label className="block text-sm font-bold text-gray-600 dark:text-gray-300 mb-1">Your Review</label>
                  <textarea value={newReview.text} onChange={(e) => setNewReview({...newReview, text:e.target.value})}
                    placeholder="Tell us about your experience..." rows={4}
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-500 dark:bg-gray-600 dark:text-white text-sm focus:outline-none focus:border-pink-main resize-none" /></div>
                <button onClick={handleSubmitReview} disabled={!newReview.name.trim()||!newReview.text.trim()||newReview.rating===0}
                  className="w-full bg-pink-main text-white font-bold text-sm py-3 rounded-md hover:bg-pink-dark transition-all disabled:opacity-40">Submit Review</button>
              </div>
            </div>
          </SectionWrapper>
        </div>
      </section>
    </div>
  );
}
