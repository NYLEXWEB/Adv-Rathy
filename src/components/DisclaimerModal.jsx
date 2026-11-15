'use client';

import React, { useState, useEffect } from 'react';
import { ShieldAlert, AlertTriangle, CheckCircle2, X, Scale } from 'lucide-react';

export default function DisclaimerModal() {
  const [isOpen, setIsOpen] = useState(true);

  // Lock body scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [isOpen]);

  // Support reopening the disclaimer if requested via custom event (e.g. from footer)
  useEffect(() => {
    const handleReopen = () => setIsOpen(true);
    window.addEventListener('open-legal-disclaimer', handleReopen);
    return () => window.removeEventListener('open-legal-disclaimer', handleReopen);
  }, []);

  const handleClose = () => {
    setIsOpen(false);
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="disclaimer-title"
      className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-5 md:p-6 bg-[#0D1110]/80 backdrop-blur-md transition-all duration-300 animate-fade-in-up"
    >
      {/* Modal Container */}
      <div
        className="relative w-full max-w-lg md:max-w-xl max-h-[92vh] flex flex-col bg-[#FAF8F3] rounded-2xl shadow-2xl border border-red-900/30 overflow-hidden ring-1 ring-red-600/20"
        style={{
          boxShadow: '0 25px 50px -12px rgba(153, 27, 27, 0.25), 0 0 0 1px rgba(185, 28, 28, 0.15)',
        }}
      >
        {/* Top Crimson Alert Accent Bar */}
        <div className="h-2 w-full bg-gradient-to-r from-red-800 via-rose-600 to-red-800 shrink-0" />

        {/* Modal Header */}
        <div className="px-5 sm:px-6 pt-5 pb-3 border-b border-[#E6E0D2] bg-[#FAF8F3] shrink-0">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              {/* Alert Red Icon Badge */}
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-red-100/80 border border-red-300/80 flex items-center justify-center text-red-700 shadow-sm shrink-0 mt-0.5">
                <ShieldAlert className="w-5 h-5 sm:w-6 sm:h-6 text-red-600" />
              </div>

              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-bold tracking-wider uppercase bg-red-100/90 text-red-800 border border-red-200 mb-1.5">
                  <AlertTriangle className="w-3 h-3 text-red-600 shrink-0" />
                  <span>Important Legal Disclaimer</span>
                </div>
                <h2
                  id="disclaimer-title"
                  className="font-cormorant text-xl sm:text-2xl font-bold text-[#0D1110] leading-tight"
                >
                  Disclaimer 
                </h2>
                <p className="text-[11px] sm:text-xs text-[#565C58] font-sans mt-0.5">
                  Adv. P. R. Rathy — Advocate &amp; Notary Public (Sultan Bathery, Wayanad)
                </p>
              </div>
            </div>

            {/* Top Close 'X' Button */}
            <button
              onClick={handleClose}
              aria-label="Close disclaimer"
              className="p-1.5 rounded-lg text-gray-400 hover:text-red-700 hover:bg-red-50 transition-colors shrink-0 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body - Scrollable on small screens */}
        <div className="px-5 sm:px-6 py-4 overflow-y-auto space-y-3.5 text-xs sm:text-sm text-[#111615] font-sans">
          
          {/* Main Red Highlighted Alert Box (Derived from BCI requirement & user reference) */}
          <div className="rounded-xl bg-gradient-to-br from-red-50/90 to-[#FFF1F2] border-l-4 border-red-600 border-y border-r border-red-200/80 p-3.5 sm:p-4 shadow-sm">
            <div className="flex items-start gap-2.5">
              <span className="text-base sm:text-lg select-none leading-none mt-0.5">📌</span>
              <div className="space-y-1">
                <span className="font-bold text-red-900 tracking-wide uppercase text-[11px] sm:text-xs block">
                  Disclaimer:
                </span>
                <p className="text-red-950 font-medium leading-relaxed">
                  This website is intended purely for legal awareness and educational purposes. This website does not constitute an advertisement or solicitation of professional work by an advocate and is in compliance with the Bar Council of India Rules.
                </p>
              </div>
            </div>
          </div>



        </div>

        {/* Modal Footer with Actions */}
        <div className="px-5 sm:px-6 py-3.5 sm:py-4 bg-[#F4EFE6] border-t border-[#E6E0D2] flex flex-col-reverse sm:flex-row items-center justify-end gap-2.5 sm:gap-3 shrink-0">
          
          {/* Secondary Close Button */}
          <button
            onClick={handleClose}
            className="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-[#D5CEC0] bg-white hover:bg-gray-50 text-[#565C58] hover:text-[#111615] text-xs sm:text-sm font-semibold transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <X className="w-4 h-4" />
            <span>Close</span>
          </button>

          {/* Primary Action Button (Red Alert Theme) */}
          <button
            onClick={handleClose}
            className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-red-700 via-rose-700 to-red-800 hover:from-red-800 hover:via-rose-800 hover:to-red-900 active:scale-[0.98] text-white font-semibold text-xs sm:text-sm tracking-wide shadow-md shadow-red-900/20 hover:shadow-lg hover:shadow-red-900/30 transition-all cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4 shrink-0 text-white" />
            <span>I Understand</span>
          </button>
          
        </div>
      </div>
    </div>
  );
}
