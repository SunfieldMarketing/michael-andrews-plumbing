"use client";

import { Phone, MessageCircle } from "lucide-react";

export default function MobileActions() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 lg:hidden pb-safe">
      <div className="flex gap-0 border-t border-neutral-200 bg-white/95 backdrop-blur-md shadow-2xl">
        <a
          href="tel:5614678277"
          className="flex-1 flex flex-col items-center justify-center gap-1 py-4 bg-brand-600 text-white font-bold text-sm active:bg-brand-700 transition-colors"
        >
          <Phone className="w-5 h-5 fill-white" />
          Call Now
        </a>
        <a
          href="sms:5614678277"
          className="flex-1 flex flex-col items-center justify-center gap-1 py-4 bg-brand-800 text-white font-bold text-sm active:bg-brand-900 transition-colors"
        >
          <MessageCircle className="w-5 h-5 fill-white" />
          Text Now
        </a>
        <a
          href="#contact"
          className="flex-1 flex flex-col items-center justify-center gap-1 py-4 bg-neutral-100 text-brand-700 font-bold text-sm active:bg-neutral-200 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
          Free Quote
        </a>
      </div>
    </div>
  );
}
