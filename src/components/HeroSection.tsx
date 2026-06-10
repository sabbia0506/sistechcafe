"use client";

import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
      {/* pink wavy background image */}
      <div className="absolute inset-0">
        <img
          src="https://i.pinimg.com/736x/f1/02/fd/f102fdaa02294b9035740b5a559e666f.jpg"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-white/40" />
      </div>

      {/* content - centered like original Figma */}
      <div className="relative text-center px-6 page-enter">
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black uppercase tracking-tight mb-4 gradient-text animate-shimmer">
          SISTECH CAFE
        </h1>
        <p className="text-gray-600 text-base sm:text-lg md:text-xl font-light max-w-lg mx-auto mb-8">
          Local Coffee brewed by Extraordinary Women in Indonesia
        </p>
        <Link
          href="/menu"
          className="inline-block bg-pink-main text-white font-bold text-sm px-8 py-3 rounded-md hover:bg-pink-dark transition-all duration-300 animate-pulse_glow hover:shadow-lg"
        >
          See our Menu
        </Link>
      </div>
    </section>
  );
}
