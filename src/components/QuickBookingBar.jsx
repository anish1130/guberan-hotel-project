import React from 'react';
import { Phone, CalendarCheck, MessageSquare } from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelData';

export default function QuickBookingBar({ onOpenBooking }) {
  return (
    <>
      {/* Mobile Sticky Bottom Action Bar */}
      <aside aria-label="Quick booking actions" className="fixed bottom-0 left-0 right-0 z-40 bg-navy-950/95 backdrop-blur-md border-t border-gold-500/30 p-3 sm:hidden shadow-2xl">
        <div className="grid grid-cols-2 gap-3">
          {/* Call Now Button */}
          <a
            href={`tel:${HOTEL_INFO.phone}`}
            className="flex items-center justify-center gap-2 bg-navy-900 border border-gold-500/40 text-gold-300 active:bg-gold-500/10 font-bold py-3 px-3 rounded-xl text-sm transition-colors shadow-sm"
          >
            <Phone className="w-4 h-4 text-gold-400" />
            <span>Call Now</span>
          </a>

          {/* Book / Enquire Button */}
          <button
            onClick={() => onOpenBooking()}
            type="button"
            className="flex items-center justify-center gap-2 bg-gradient-to-r from-gold-500 to-gold-600 active:from-gold-600 active:to-gold-700 text-navy-950 font-bold py-3 px-3 rounded-xl text-sm shadow-md"
          >
            <CalendarCheck className="w-4 h-4" />
            <span>Book / Enquire</span>
          </button>
        </div>
      </aside>

      {/* Desktop Floating Action Pill (Corner) */}
      <aside aria-label="Floating direct actions" className="hidden lg:flex fixed bottom-6 left-6 z-40 bg-navy-950/90 backdrop-blur-md border border-gold-500/40 rounded-full p-1.5 shadow-2xl items-center gap-2 text-white">
        <a
          href={`tel:${HOTEL_INFO.phone}`}
          className="flex items-center gap-2 px-4 py-2 rounded-full hover:bg-white/10 text-xs font-semibold text-gold-300 transition-colors"
        >
          <Phone className="w-3.5 h-3.5 text-gold-400" />
          <span>Call: {HOTEL_INFO.phoneDisplay}</span>
        </a>
        <span className="w-[1px] h-4 bg-white/20"></span>
        <button
          onClick={() => onOpenBooking()}
          type="button"
          className="bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold px-4 py-2 rounded-full text-xs transition-colors shadow-sm"
        >
          Book / Enquire
        </button>
      </aside>
    </>
  );
}
