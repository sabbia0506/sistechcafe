"use client";

import { FaInstagram, FaTwitter, FaWhatsapp } from "react-icons/fa";

export default function Footer() {
  const socials = [
    { icon: FaInstagram, href: "#", label: "Instagram" },
    { icon: FaTwitter, href: "#", label: "Twitter" },
    { icon: FaWhatsapp, href: "#", label: "WhatsApp" },
  ];

  return (
    <footer className="relative overflow-hidden">
      {/* background image */}
      <div className="absolute inset-0">
        <img
          src="https://i.pinimg.com/736x/6f/22/d8/6f22d85e2a3932aa906abb18b12756f3.jpg"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-pink-main/80" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-8">
        <div className="flex justify-center gap-4 mb-4">
          {socials.map((social) => (
            <a key={social.label} href={social.href} aria-label={social.label}
              className="text-white text-lg w-10 h-10 flex items-center justify-center rounded-full bg-white/15 hover:bg-white/30 transition-all duration-300 hover:scale-110 hover:-translate-y-1">
              <social.icon />
            </a>
          ))}
        </div>
        <p className="text-center text-white/90 text-sm font-light">
          Made with Love by <span className="font-semibold">Sabbia Meilandri Putri Delarosya</span>
        </p>
      </div>
    </footer>
  );
}
