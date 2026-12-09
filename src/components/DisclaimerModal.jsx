'use client';

import React, { useState, useEffect } from 'react';
import { AlertCircle } from 'lucide-react';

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

  const handleAgree = () => {
    setIsOpen(false);
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="disclaimer-title"
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-[2px] transition-opacity duration-200"
    >
      {/* Modal Container */}
      <div className="relative w-full max-w-lg sm:max-w-xl max-h-[90vh] flex flex-col bg-white rounded-lg shadow-2xl border border-gray-200 border-t-4 border-t-red-600 overflow-hidden font-sans">
        {/* Modal Header */}
        <div className="px-6 py-5 border-b border-gray-200 bg-white flex items-center gap-2.5 shrink-0">
          <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
          <h2
            id="disclaimer-title"
            className="text-2xl font-bold tracking-wide text-[#2b2b2b] uppercase"
          >
            DISCLAIMER
          </h2>
        </div>

        {/* Modal Body */}
        <div className="px-6 py-5 overflow-y-auto bg-white text-[14px] sm:text-[15px] leading-[1.65] text-[#333333]">
          <p>
            As per the norms set by the Bar Council of India, law firms are not authorized to
            solicit work and publicize. All the information, publications and legal commentary
            provided on www.adv-p-r-rathy.in is for illustrative purposes only and should not be
            regarded or relied upon as legal advice. While the content provided is accurate as at
            the time of first publication, it is updated frequently as and when laws and
            regulations change. The site clearly states it is not intended to be a source of
            advertising or solicitation, nor is it an invitation for a lawyer-client
            relationship, and transmission, receipt or use of this site does not constitute or
            create a lawyer-client relationship. By clicking the &ldquo;I Agree&rdquo; button and
            retrieving information from this website, the user accepts that he/she is doing it out
            of free will and any reliance on the information contained on www.adv-p-r-rathy.in is
            solely at the user&apos;s own risk. Specific legal advice should always be obtained
            before acting upon any information or commentary provided on the site. Further, the
            recipients of content from this site should not act, or refrain from acting, based
            upon any or all of the contents on this site.
          </p>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 bg-white border-t border-gray-200 flex items-center justify-end shrink-0">
          <button
            type="button"
            onClick={handleAgree}
            className="px-5 py-2.5 rounded-md bg-[#007bff] hover:bg-[#0069d9] active:bg-[#0062cc] text-white text-sm font-medium shadow-sm transition-colors cursor-pointer"
          >
            I Agree
          </button>
        </div>
      </div>
    </div>
  );
}
