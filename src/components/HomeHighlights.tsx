"use client";

import { useState } from "react";
import SectionWrapper from "./SectionWrapper";
import Link from "next/link";

const orderPlatforms = [
  { name:"GoFood", img:"https://i.pinimg.com/1200x/02/e9/3f/02e93f409c073b09f20262ed135fccca.jpg" },
  { name:"GrabFood", img:"https://i.pinimg.com/736x/44/bc/44/44bc449b0b493bd537307040164bc650.jpg" },
  { name:"ShopeeFood", img:"https://i.pinimg.com/1200x/c6/4d/1e/c64d1ed9935dcb16b8696cdce4a0f0a5.jpg" },
];

const featuredItems = [
  { name:"Iced Caramel Latte", price:"Rp 35.000", img:"https://i.pinimg.com/736x/42/df/eb/42dfebab83b0685722c0243f8668502d.jpg" },
  { name:"Gayo Pour Over", price:"Rp 40.000", img:"https://i.pinimg.com/736x/6b/68/45/6b6845b2b74106e3872edd269e8b58f3.jpg" },
  { name:"Butter Croissant", price:"Rp 28.000", img:"https://i.pinimg.com/control1/736x/cd/a8/98/cda8985f22cb4b43505db5917407f2e9.jpg" },
];

const stats = [
  { number:"500+", label:"Happy Guests" },
  { number:"10+", label:"Coffee Origins" },
  { number:"100%", label:"Women Team" },
  { number:"5.0", label:"Avg Rating" },
];

export default function HomeHighlights() {
  const [stamps, setStamps] = useState(3);

  return (
    <>
      {/* order via platforms */}
      <section className="py-20 px-6 bg-white dark:bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <SectionWrapper>
            <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 dark:text-white mb-4">
              Order From <span className="text-pink-main">Anywhere</span>
            </h2>
            <p className="text-center text-gray-500 dark:text-gray-400 mb-14">Also available on your favorite delivery apps</p>
          </SectionWrapper>
          <div className="grid md:grid-cols-3 gap-6">
            {orderPlatforms.map((p, i) => (
              <SectionWrapper key={p.name} delay={i * 150}>
                <a href="#" className="block menu-card bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-700 perspective-container">
                  <div className="card-3d">
                    <div className="overflow-hidden p-4 flex items-center justify-center bg-white dark:bg-gray-800">
                      <img src={p.img} alt={p.name} className="w-full h-auto object-contain hover:scale-105 transition-transform duration-500" />
                    </div>
                    <div className="p-4 text-center">
                      <h3 className="font-bold text-gray-800 dark:text-white">{p.name}</h3>
                      <p className="text-pink-main text-sm font-medium mt-1">Order Now</p>
                    </div>
                  </div>
                </a>
              </SectionWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* stats */}
      <section className="py-10 px-6 bg-pink-main">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <SectionWrapper key={stat.label} delay={i * 100}>
              <div className="text-center text-white">
                <p className="text-3xl md:text-4xl font-black">{stat.number}</p>
                <p className="text-white/80 text-xs font-medium mt-1">{stat.label}</p>
              </div>
            </SectionWrapper>
          ))}
        </div>
      </section>

      {/* customer favorites */}
      <section className="py-20 px-6 bg-gray-bg dark:bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <SectionWrapper>
            <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 dark:text-white mb-14">
              Customer <span className="text-pink-main">Favorites</span>
            </h2>
          </SectionWrapper>
          <div className="grid md:grid-cols-3 gap-8">
            {featuredItems.map((item, i) => (
              <SectionWrapper key={item.name} delay={i * 150}>
                <div className="menu-card bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-700">
                  <div className="aspect-square overflow-hidden">
                    <img src={item.img} alt={item.name} className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-gray-800 dark:text-white">{item.name}</h3>
                    <p className="text-pink-main font-bold mt-1">{item.price}</p>
                  </div>
                </div>
              </SectionWrapper>
            ))}
          </div>
          <SectionWrapper delay={450}>
            <div className="text-center mt-12">
              <Link href="/menu" className="inline-block bg-pink-main text-white font-bold text-sm px-8 py-3.5 rounded-md hover:bg-pink-dark transition-all">
                View Full Menu
              </Link>
            </div>
          </SectionWrapper>
        </div>
      </section>

      {/* stamp card section */}
      <section className="py-20 px-6 bg-white dark:bg-gray-900">
        <div className="max-w-4xl mx-auto">
          <SectionWrapper>
            <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 dark:text-white mb-4">
              Sistech <span className="text-pink-main">Stamp Card</span>
            </h2>
            <p className="text-center text-gray-500 dark:text-gray-400 mb-10">Collect stamps with every visit. 8 stamps = FREE drink!</p>
          </SectionWrapper>

          <SectionWrapper delay={200}>
            <div className="bg-pink-soft dark:bg-gray-800 rounded-3xl p-8 md:p-12">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                {/* polaroid frame stamp card image */}
                <div className="flex justify-center">
                  <div className="bg-white p-4 pb-14 rounded-sm shadow-xl transform -rotate-2 hover:rotate-0 transition-transform duration-500">
                    <img src="https://i.pinimg.com/736x/da/ab/3d/daab3dd1949086aa87b455a804a445f4.jpg" alt="Sistech Stamp Card"
                      className="w-72 h-auto object-contain" />
                    <p className="text-center text-gray-500 text-xs mt-4 font-medium">Sistech Cafe Stamp Card</p>
                  </div>
                </div>

                {/* stamp card interactive */}
                <div>
                  <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4">How It Works</h3>
                  <div className="space-y-3 mb-6">
                    <div className="flex items-start gap-3">
                      <span className="bg-pink-main text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">1</span>
                      <p className="text-gray-600 dark:text-gray-300 text-sm">Buy any drink or food item at Sistech Cafe</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="bg-pink-main text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">2</span>
                      <p className="text-gray-600 dark:text-gray-300 text-sm">Get 1 stamp per visit (max 1 per day)</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="bg-pink-main text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">3</span>
                      <p className="text-gray-600 dark:text-gray-300 text-sm">Collect 8 stamps and redeem a FREE drink of your choice!</p>
                    </div>
                  </div>

                  {/* interactive stamps */}
                  <p className="text-sm font-bold text-gray-700 dark:text-gray-200 mb-3">Your Progress: {stamps}/8 stamps</p>
                  <div className="grid grid-cols-4 gap-2 mb-4">
                    {[1,2,3,4,5,6,7,8].map((n) => (
                      <div key={n} className={`aspect-square rounded-xl flex items-center justify-center text-lg font-bold border-2 transition-all duration-300 ${
                        n <= stamps ? "bg-pink-main border-pink-main text-white scale-100" : "bg-gray-100 dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-300 dark:text-gray-500"
                      }`}>
                        {n <= stamps ? "★" : n}
                      </div>
                    ))}
                  </div>
                  <button onClick={() => setStamps(Math.min(8, stamps + 1))}
                    className="w-full bg-pink-main text-white font-bold text-sm py-2.5 rounded-md hover:bg-pink-dark transition-all disabled:opacity-40"
                    disabled={stamps >= 8}>
                    {stamps >= 8 ? "Redeem Your Free Drink!" : "Add Stamp (Demo)"}
                  </button>
                  {stamps >= 8 && <p className="text-green-500 text-sm font-bold text-center mt-2">Congratulations! You earned a FREE drink!</p>}
                </div>
              </div>
            </div>
          </SectionWrapper>
        </div>
      </section>
    </>
  );
}