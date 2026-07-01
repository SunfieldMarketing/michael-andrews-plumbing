"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Phone, Menu, X } from "lucide-react";

const links = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Service Area", href: "#service-area" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-xl shadow-md shadow-brand-900/5 border-b border-neutral-100"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex h-20 items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-9 h-9 rounded-xl bg-brand-600 flex items-center justify-center shadow-lg shadow-brand-600/30">
            <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-white" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2a7 7 0 0 1 7 7c0 3.87-7 13-7 13S5 12.87 5 9a7 7 0 0 1 7-7z"/>
              <circle cx="12" cy="9" r="2.5"/>
            </svg>
          </div>
          <div>
            <span className={`block font-display font-extrabold text-lg leading-none tracking-tight transition-colors ${scrolled ? "text-brand-900" : "text-white"}`}>
              Andrews Coastal
            </span>
            <span className={`text-xs font-medium tracking-wide transition-colors ${scrolled ? "text-brand-600" : "text-brand-300"}`}>
              PLUMBING
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`text-sm font-semibold transition-colors hover:text-brand-500 ${scrolled ? "text-neutral-700" : "text-white/90"}`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href="tel:5614678277"
            className={`flex items-center gap-2 rounded-xl px-5 h-11 text-sm font-bold transition-all shadow-lg ${
              scrolled
                ? "bg-brand-600 text-white hover:bg-brand-700 shadow-brand-600/25"
                : "bg-white text-brand-700 hover:bg-brand-50"
            }`}
          >
            <Phone className="w-4 h-4" />
            (561) 467-8277
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className={`lg:hidden p-2 rounded-xl ${scrolled ? "text-neutral-800" : "text-white"}`}
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-white border-t border-neutral-100 px-4 pb-6 pt-3 space-y-2 shadow-xl">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block py-3 px-4 rounded-xl font-semibold text-neutral-700 hover:bg-brand-50 hover:text-brand-600 transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="tel:5614678277"
            className="flex items-center gap-2 btn-primary w-full mt-3 justify-center"
          >
            <Phone className="w-4 h-4" />
            Call (561) 467-8277
          </a>
        </div>
      )}
    </header>
  );
}
