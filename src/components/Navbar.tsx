"use client"

import { useState, useEffect } from "react"
import { Phone, MessageSquare } from "lucide-react"

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <>
      <header 
        className={`fixed top-0 z-50 w-full transition-all duration-300 ${
          scrolled 
            ? "bg-white/70 backdrop-blur-lg text-gray-800 border-b border-white/50 shadow-sm" 
            : "bg-transparent text-white"
        }`}
      >
        <div className="max-w-7xl mx-auto flex h-20 items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <span className="font-display font-extrabold text-2xl tracking-tight">
              Andrews Coastal
            </span>
            <span className={`font-semibold text-lg hidden sm:inline-block ${scrolled ? 'text-gray-500' : 'text-white/80'}`}>
              | Plumbing
            </span>
          </div>
          <nav className="hidden md:flex gap-8">
            <a href="#services" className="text-sm font-medium hover:text-primary transition-colors">Services</a>
            <a href="#about" className="text-sm font-medium hover:text-primary transition-colors">About</a>
            <a href="#testimonials" className="text-sm font-medium hover:text-primary transition-colors">Testimonials</a>
          </nav>
          <div className="flex items-center gap-4">
            <a 
              href="tel:5614678277" 
              className={`hidden md:flex h-11 items-center justify-center rounded-lg px-6 text-sm font-medium transition-colors premium-shadow ${
                scrolled 
                  ? "bg-primary text-white hover:bg-primary-dark" 
                  : "bg-white text-primary hover:bg-gray-100"
              }`}
            >
              <Phone className="w-4 h-4 mr-2" />
              (561) 467-8277
            </a>
          </div>
        </div>
      </header>

      {/* Sticky Mobile Action Buttons */}
      <div className="fixed bottom-6 left-0 right-0 z-50 flex justify-center gap-4 px-4 md:hidden">
        <a href="tel:5614678277" className="flex-1 flex h-14 items-center justify-center gap-2 rounded-xl bg-primary text-white font-bold premium-shadow active:scale-95 transition-transform">
          <Phone className="w-5 h-5 fill-current" />
          Call Now
        </a>
        <a href="sms:5614678277" className="flex-1 flex h-14 items-center justify-center gap-2 rounded-xl bg-white text-primary font-bold premium-shadow active:scale-95 transition-transform">
          <MessageSquare className="w-5 h-5 fill-current" />
          Text Now
        </a>
      </div>
    </>
  )
}
