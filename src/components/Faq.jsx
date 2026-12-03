import React, { useState } from 'react';
import { ChevronDown, HelpCircle, Phone } from 'lucide-react';
import { FAQ_DATA, HOTEL_INFO } from '../data/hotelData';

export default function Faq() {
  const [openIdx, setOpenIdx] = useState(0);

  const toggleFaq = (index) => {
    setOpenIdx(openIdx === index ? -1 : index);
  };

  return (
    <section className="py-20 sm:py-24 bg-navy-900 relative border-t border-white/5">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gold-500/15 border border-gold-500/30 text-gold-300 text-xs font-semibold tracking-wider uppercase mb-3.5">
            Helpful Information
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mb-3 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-sm sm:text-base text-gray-300">
            Clear details regarding hourly stays, check-in, amenities, and policies.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-3.5">
          {FAQ_DATA.map((faq, index) => {
            const isOpen = openIdx === index;
            return (
              <div
                key={index}
                className="bg-navy-950 rounded-2xl border border-white/10 shadow-soft overflow-hidden transition-all duration-200"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(index)}
                  className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="font-serif text-base sm:text-lg font-bold text-white hover:text-gold-300 transition-colors">
                    {faq.question}
                  </span>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-transform duration-200 ${
                    isOpen ? 'bg-gold-500 text-navy-950 rotate-180' : 'bg-navy-900 border border-white/10 text-gold-300'
                  }`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-5 pt-2 text-sm text-gray-300 leading-relaxed border-t border-white/10 animate-fade-in">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still have questions? */}
        <div className="mt-10 text-center bg-navy-950 rounded-2xl p-6 border border-gold-500/25 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left">
            <h4 className="font-serif text-base font-bold text-white">
              Have another question before booking?
            </h4>
            <p className="text-xs text-gray-300 mt-0.5">
              Call Thennarasu directly at {HOTEL_INFO.phoneDisplay} for immediate assistance.
            </p>
          </div>

          <a
            href={`tel:${HOTEL_INFO.phone}`}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-navy-950 font-bold text-xs px-5 py-2.5 rounded-xl transition-all shadow-sm flex-shrink-0"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>Call Now</span>
          </a>
        </div>

      </div>
    </section>
  );
}
