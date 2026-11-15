'use client';

import React from 'react';
import { Phone, Mail, MapPin, MessageSquare, AlertTriangle } from 'lucide-react';

export default function Footer() {
  const whatsappUrl = "https://wa.me/919745569225?text=Hello%20Adv.%20P.%20R.%20Rathy%2C%20I%20would%20like%20to%20make%20a%20legal%20enquiry.";

  const handleOpenDisclaimer = (e) => {
    e.preventDefault();
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('open-legal-disclaimer'));
    }
  };

  return (
    <footer className="bg-[#0D1110] text-white border-t border-[#6B7E74]/30 pt-16 pb-12 font-sans relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-[#6B7E74]/20">
          
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <a href="/#home" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#6B7E74]/20 border border-[#6B7E74]/50 flex items-center justify-center p-1">
                <img 
                  src="/advocate-notary-logo.webp" 
                  alt="Adv. P. R. Rathy Logo" 
                  className="w-full h-full object-contain" 
                  width={40}
                  height={40}
                />
              </div>
              <div className="flex flex-col">
                <span className="font-cormorant text-xl font-bold text-white tracking-wider leading-tight">
                  ADV. P. R. RATHY
                </span>
                <span className="text-[10px] font-bold text-[#6B7E74] tracking-[0.2em] uppercase font-sans">
                  ADVOCATE &amp; NOTARY
                </span>
              </div>
            </a>

            <p className="text-xs text-[#D0D4D2] leading-relaxed max-w-sm font-sans">
              22 years of legal practice in Notary Public, Family Court, Criminal, and Civil matters across Wayanad District and Kerala courts.
            </p>

            <div className="pt-2">
              <span className="text-[10px] font-mono text-[#6B7E74] uppercase tracking-wider block">
                BAR COUNCIL ENROLLMENT: K/000931/2004 (21.11.2004)
              </span>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-cinzel text-sm font-bold text-white tracking-wider uppercase">
              QUICK NAVIGATION
            </h4>
            <ul className="space-y-2 text-xs text-[#D0D4D2]">
              <li><a href="/#home" className="hover:text-[#6B7E74] transition-colors">Home</a></li>
              <li><a href="/#about" className="hover:text-[#6B7E74] transition-colors">About Adv. P. R. Rathy</a></li>
              <li><a href="/#practice-areas" className="hover:text-[#6B7E74] transition-colors">Practice Areas</a></li>
              <li><a href="/notary-services" className="hover:text-[#6B7E74] transition-colors">Notary Services</a></li>
              <li><a href="/#experience" className="hover:text-[#6B7E74] transition-colors">Practice Jurisdiction</a></li>
              <li><a href="/#contact" className="hover:text-[#6B7E74] transition-colors">Contact Office</a></li>
            </ul>
          </div>

          {/* Contact Details Column */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-cinzel text-sm font-bold text-white tracking-wider uppercase">
              OFFICE LOCATION
            </h4>
            
            <div className="space-y-2.5 text-xs text-[#D0D4D2]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#6B7E74] shrink-0 mt-0.5" />
                <span>O.K. Khalid Building, Near Court Complex, Sultan Bathery, Wayanad District, Kerala – 673592</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#6B7E74] shrink-0" />
                <a href="tel:+919745569225" className="hover:text-[#6B7E74] font-mono">97455 69225</a>
              </div>
              <div className="flex items-center gap-2.5">
                <MessageSquare className="w-4 h-4 text-[#6B7E74] shrink-0" />
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#6B7E74] font-sans font-bold text-[#6B7E74]">WhatsApp Direct</a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#6B7E74] shrink-0" />
                <a href="mailto:advpraarathy123@gmail.com" className="hover:text-[#6B7E74] break-all">advpraarathy123@gmail.com</a>
              </div>
            </div>
          </div>

        </div>

        {/* Structured Disclaimer Container */}
        <div className="border-t border-[#6B7E74]/20 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#A3B2AA]">
          <p className="max-w-2xl text-[11px] leading-relaxed text-[#A3B2AA]">
            <span className="text-red-400 font-semibold inline-flex items-center gap-1 mr-1">
              <AlertTriangle className="w-3 h-3 text-red-400 inline" />
              Disclaimer:
            </span>
            This website is intended purely for legal awareness and educational purposes. This website does not constitute an advertisement or solicitation of professional work in compliance with the Bar Council of India Rules.
          </p>
          <button
            type="button"
            onClick={handleOpenDisclaimer}
            className="text-[11px] font-semibold text-red-300 hover:text-white underline underline-offset-4 transition-colors whitespace-nowrap cursor-pointer shrink-0"
          >
            View Disclaimer Popup
          </button>
        </div>

        {/* Bottom Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#8C9490] pt-2">
          <p>© {new Date().getFullYear()} Adv. P. R. Rathy (B.A., LL.B.). All rights reserved.</p>
          <p className="font-cormorant italic text-[#6B7E74] text-xs">Advocate &amp; Notary — Sultan Bathery, Wayanad</p>
        </div>

      </div>
    </footer>
  );
}
