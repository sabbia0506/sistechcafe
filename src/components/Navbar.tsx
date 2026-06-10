"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaMoon, FaSun } from "react-icons/fa";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => { setIsOpen(false); }, [pathname]);

  const toggleDark = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
  };

  const navLinks = [
    { href:"/menu", label:"Menu" },
    { href:"/about", label:"About Us" },
    { href:"/promo", label:"Promo" },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-white/95 dark:bg-gray-900/95 shadow-md glass" : "bg-white dark:bg-gray-900"}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="text-pink-main font-extrabold text-lg tracking-wide hover:text-pink-dark transition-colors">SISTECH CAFE</Link>
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}
                className={`relative text-sm font-bold transition-colors py-1 ${pathname === link.href ? "text-pink-main" : "text-gray-700 dark:text-gray-200 hover:text-pink-main"}`}>
                {link.label}
                {pathname === link.href && <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-pink-main rounded-full" />}
              </Link>
            ))}
            <Link href="/login"
              className={`text-sm font-bold px-5 py-1.5 rounded-md transition-all ${pathname === "/login" ? "bg-pink-dark text-white" : "bg-pink-main text-white hover:bg-pink-dark"}`}>
              Login
            </Link>
            <button onClick={toggleDark} className="text-gray-500 dark:text-gray-300 hover:text-pink-main transition-colors p-2" aria-label="Toggle dark mode">
              {dark ? <FaSun size={16} /> : <FaMoon size={16} />}
            </button>
          </div>
          <div className="md:hidden flex items-center gap-2">
            <button onClick={toggleDark} className="text-gray-500 dark:text-gray-300 p-2"><FaMoon size={14} /></button>
            <button onClick={() => setIsOpen(!isOpen)} className="flex flex-col gap-1.5 p-2">
              <span className={`block w-6 h-0.5 bg-gray-700 dark:bg-gray-200 transition-all ${isOpen ? "rotate-45 translate-y-2" : ""}`} />
              <span className={`block w-6 h-0.5 bg-gray-700 dark:bg-gray-200 transition-all ${isOpen ? "opacity-0" : ""}`} />
              <span className={`block w-6 h-0.5 bg-gray-700 dark:bg-gray-200 transition-all ${isOpen ? "-rotate-45 -translate-y-2" : ""}`} />
            </button>
          </div>
        </div>
      </div>
      <div className={`md:hidden overflow-hidden transition-all duration-300 ${isOpen ? "max-h-72 opacity-100" : "max-h-0 opacity-0"}`}>
        <div className="bg-white dark:bg-gray-800 border-t border-gray-100 dark:border-gray-700 px-6 py-4 space-y-3 shadow-lg">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}
              className={`block text-sm font-bold py-2 ${pathname === link.href ? "text-pink-main" : "text-gray-700 dark:text-gray-200 hover:text-pink-main"}`}>
              {link.label}
            </Link>
          ))}
          <Link href="/login" className="block text-sm font-bold text-center bg-pink-main text-white py-2.5 rounded-md hover:bg-pink-dark">Login</Link>
        </div>
      </div>
    </nav>
  );
}
