import Link from "next/link";
import { Phone, MapPin, Clock, Mail, ArrowRight } from "lucide-react";

const serviceLinks = [
  "Service Plumbing",
  "Drain Cleaning",
  "Water Heater Repair",
  "Toilet & Faucet Repair",
  "Leak Detection",
  "Garbage Disposal",
];

const areaLinks = [
  "North Lauderdale, FL 33068",
  "Tamarac, FL 33321",
  "Margate, FL 33063",
  "Coral Springs, FL 33065",
  "Pompano Beach, FL 33069",
];

export default function Footer() {
  return (
    <footer className="section-darker relative overflow-hidden">
      {/* Subtle grid */}
      <div className="absolute inset-0 bg-grid-dark pointer-events-none" />

      {/* CTA strip */}
      <div className="relative z-10 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-2xl font-extrabold text-white mb-1">
              Ready to get your plumbing fixed?
            </h3>
            <p className="text-brand-300 text-sm">Same-day service available. Call or text Mike directly.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <a href="tel:5614678277" className="btn-white text-sm px-6 h-12 gap-2">
              <Phone className="w-4 h-4" /> (561) 467-8277
            </a>
            <a href="#contact" className="btn-primary text-sm px-6 h-12 gap-2">
              Free Estimate <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Main grid */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="space-y-5 sm:col-span-2 lg:col-span-1">
          <div>
            <h2 className="font-display font-extrabold text-2xl text-white">Andrews Coastal</h2>
            <p className="text-brand-400 font-semibold tracking-widest text-xs uppercase mt-0.5">Plumbing</p>
          </div>
          <p className="text-brand-200/70 text-sm leading-relaxed">
            Professional, reliable, and transparent plumbing services for North Lauderdale and the surrounding Broward County communities.
          </p>
          <div className="flex items-center gap-3 text-brand-300">
            <Phone className="w-4 h-4 text-brand-400" />
            <a href="tel:5614678277" className="font-bold hover:text-white transition-colors">(561) 467-8277</a>
          </div>
        </div>

        {/* Services */}
        <div>
          <h4 className="font-display font-bold text-white mb-5">Our Services</h4>
          <ul className="space-y-2">
            {serviceLinks.map((s) => (
              <li key={s}>
                <a href="#services" className="text-brand-200/70 text-sm hover:text-white transition-colors flex items-center gap-2 group">
                  <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  {s}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Service Area */}
        <div>
          <h4 className="font-display font-bold text-white mb-5">Service Area</h4>
          <ul className="space-y-2">
            {areaLinks.map((a) => (
              <li key={a}>
                <span className="text-brand-200/70 text-sm flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 mt-0.5 text-brand-400 shrink-0" />
                  {a}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-display font-bold text-white mb-5">Contact</h4>
          <ul className="space-y-4">
            <li className="flex items-start gap-3 text-sm text-brand-200/70">
              <Phone className="w-4 h-4 text-brand-400 mt-0.5 shrink-0" />
              <a href="tel:5614678277" className="hover:text-white transition-colors">(561) 467-8277</a>
            </li>
            <li className="flex items-start gap-3 text-sm text-brand-200/70">
              <MapPin className="w-4 h-4 text-brand-400 mt-0.5 shrink-0" />
              North Lauderdale, FL 33068
            </li>
            <li className="flex items-start gap-3 text-sm text-brand-200/70">
              <Clock className="w-4 h-4 text-brand-400 mt-0.5 shrink-0" />
              <span>Mon–Sat: 7am–7pm<br />Emergency: 24/7</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative z-10 border-t border-white/10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-brand-400/60">
        <p>© {new Date().getFullYear()} Andrews Coastal Plumbing. All rights reserved. | North Lauderdale, FL</p>
        <div className="flex gap-4">
          <a href="/privacy" className="hover:text-brand-300 transition-colors">Privacy Policy</a>
          <a href="/sitemap.xml" className="hover:text-brand-300 transition-colors">Sitemap</a>
        </div>
      </div>
    </footer>
  );
}
