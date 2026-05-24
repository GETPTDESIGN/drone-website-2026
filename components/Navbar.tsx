"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "#capabilities", label: "Capabilities" },
  { href: "#portfolio", label: "Portfolio" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#estimators", label: "Estimators" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Utility bar */}
      <div className="bg-brand-charcoal text-zinc-400 text-[11px] py-2 px-4 md:px-8 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <span className="text-brand-gold font-semibold">$5M General Liability Insured</span>
          <span className="hidden md:inline">48-Hour Delivery Guarantee</span>
        </div>
        <span>Serving Metro Phoenix &amp; Valleywide</span>
      </div>

      {/* Main nav */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-zinc-200"
            : "bg-white border-b border-zinc-200"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex justify-between items-center">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-brand-gold rounded flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
              <span className="font-serif text-white font-bold text-lg leading-none">PT</span>
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-base tracking-widest text-brand-charcoal font-bold leading-none uppercase">
                PT <span className="text-brand-gold">Design</span>
              </span>
              <span className="text-[9px] uppercase tracking-[0.22em] text-zinc-400 mt-0.5">
                Aerial &amp; Architectural Media
              </span>
            </div>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex gap-8 text-[11px] uppercase tracking-widest font-bold">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-zinc-500 hover:text-brand-gold transition-colors"
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* CTA + hamburger */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-2 border-2 border-brand-gold text-brand-gold hover:bg-brand-gold hover:text-white font-bold text-[11px] uppercase tracking-widest py-2.5 px-5 rounded transition-all duration-200"
            >
              Book Site Inspection
            </a>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden text-zinc-600 hover:text-brand-gold"
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden bg-white border-t border-zinc-100 px-4 py-4 flex flex-col gap-1">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className="text-zinc-600 hover:text-brand-gold py-2.5 text-sm uppercase font-bold tracking-wider border-b border-zinc-50"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="mt-3 text-center bg-brand-gold text-white font-bold text-sm uppercase py-3 rounded"
            >
              Book Site Inspection
            </a>
          </div>
        )}
      </header>
    </>
  );
}
