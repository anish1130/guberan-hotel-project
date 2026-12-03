import React from 'react';
import { Phone, Clock, HelpCircle, ShieldCheck } from 'lucide-react';
import RoomCard from './RoomCard';
import { ROOMS_DATA, HOTEL_INFO } from '../data/hotelData';

export default function Rooms({ onSelectRoom }) {
  return (
    <section id="rooms" className="py-20 sm:py-28 bg-navy-900 relative">
      {/* Decorative top border line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-[2px] bg-gradient-to-r from-transparent via-gold-400 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-18">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold-500/15 border border-gold-500/30 text-gold-300 text-xs font-semibold tracking-wider uppercase mb-3.5">
            Transparent Pricing • Zero Hidden Fees
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            Rooms Designed for Your Comfort
          </h2>

          <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
            Choose a stay that fits your time and travel needs. Whether you need a swift hourly freshen-up during transit or an overnight restful stay with family.
          </p>
        </div>

        {/* Room Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 max-w-5xl mx-auto mb-12">
          {ROOMS_DATA.map((room) => (
            <RoomCard
              key={room.id}
              room={room}
              onSelectRoom={onSelectRoom}
            />
          ))}
        </div>

        {/* Quick Assistance Banner */}
        <div className="max-w-4xl mx-auto bg-navy-950 text-white rounded-2xl p-6 sm:p-8 border border-gold-500/30 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-gold-500/20 text-gold-400 flex items-center justify-center flex-shrink-0">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif text-lg font-semibold text-gold-100">
                Need Flexible Check-in or Hourly Extension?
              </h4>
              <p className="text-sm text-gray-300 mt-1">
                Speak directly with Thennarasu for custom arrival times, group stays, or quick queries in Tittakudi.
              </p>
            </div>
          </div>

          <a
            href={`tel:${HOTEL_INFO.phone}`}
            className="inline-flex items-center gap-2.5 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-navy-950 font-bold px-6 py-3 rounded-xl text-sm transition-all shadow-md hover:shadow-gold-glow flex-shrink-0"
          >
            <Phone className="w-4 h-4" />
            <span>Call: {HOTEL_INFO.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
