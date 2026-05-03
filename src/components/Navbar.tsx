"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-black/80 backdrop-blur-xl border-b border-gray-800/50 shadow-lg shadow-black/20"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative flex-shrink-0">
              <div className="absolute inset-0 bg-orange-500/20 blur-lg rounded-lg group-hover:bg-orange-500/30 transition-colors" />
              <img src="/logo.png" alt="Ironflame Solutions" className="h-12 w-auto relative" />
            </div>
            <div className="flex flex-col gap-0">
              <span className="text-white font-bold text-xl leading-none tracking-wide uppercase">
                IRONFLAME
              </span>
              <span className="text-orange-500 font-bold text-xl leading-none tracking-wide uppercase">
                SOLUTIONS
              </span>
              <span className="text-white/40 font-medium text-[9px] tracking-[0.25em] uppercase mt-1">
                FORGE · BUILD · IGNITE
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            <Link href="/" className="text-gray-300 hover:text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
              Home
            </Link>
            <Link href="/about" className="text-gray-300 hover:text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
              About
            </Link>
            <Link href="/services" className="text-gray-300 hover:text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
              Services
            </Link>
            <Link href="/contact" className="text-gray-300 hover:text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
              Contact
            </Link>
            <Link
              href="/contact"
              className="ml-4 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/25"
            >
              Let's Talk
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-black/95 backdrop-blur-xl border-t border-gray-800">
          <div className="px-4 py-4 space-y-1">
            <Link href="/" className="block text-gray-300 hover:text-white hover:bg-white/5 px-4 py-3 rounded-lg transition-colors" onClick={() => setIsOpen(false)}>Home</Link>
            <Link href="/about" className="block text-gray-300 hover:text-white hover:bg-white/5 px-4 py-3 rounded-lg transition-colors" onClick={() => setIsOpen(false)}>About</Link>
            <Link href="/services" className="block text-gray-300 hover:text-white hover:bg-white/5 px-4 py-3 rounded-lg transition-colors" onClick={() => setIsOpen(false)}>Services</Link>
            <Link href="/contact" className="block text-gray-300 hover:text-white hover:bg-white/5 px-4 py-3 rounded-lg transition-colors" onClick={() => setIsOpen(false)}>Contact</Link>
            <Link href="/contact" className="block bg-gradient-to-r from-orange-500 to-orange-600 text-white px-4 py-3 rounded-xl font-semibold text-center mt-4" onClick={() => setIsOpen(false)}>Let's Talk</Link>
          </div>
        </div>
      )}
    </nav>
  );
}