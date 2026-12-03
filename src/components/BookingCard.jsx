import React, { useState } from 'react';
import { Calendar, Users, Clock, ArrowRight, Sparkles } from 'lucide-react';
import { ROOMS_DATA } from '../data/hotelData';

export default function BookingCard({ onCheckAvailability, className = '' }) {
  const [stayType, setStayType] = useState('daily-stay');
  const [checkInDate, setCheckInDate] = useState(() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  });
  const [checkOutDate, setCheckOutDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  const [refreshDuration, setRefreshDuration] = useState('1 Hour (₹100)');
  const [guests, setGuests] = useState('1 Guest');

  const handleSubmit = (e) => {
    e.preventDefault();
    onCheckAvailability({
      stayType,
      checkInDate,
      checkOutDate: stayType === 'refresh-room' ? 'Same Day (Hourly)' : checkOutDate,
      duration: stayType === 'refresh-room' ? refreshDuration : 'Daily Stay',
      guests
    });
  };

  return (
    <div className={`w-full max-w-5xl mx-auto ${className}`}>
      <div className="bg-navy-950/90 backdrop-blur-md rounded-2xl border border-gold-500/30 p-4 sm:p-6 shadow-2xl text-white">
        {/* Card Header / Stay Type Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-white/10">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-gold-400" />
            <span className="text-xs sm:text-sm font-medium text-gray-200 tracking-wide uppercase">
              Quick Reservation & Availability
            </span>
          </div>

          <div className="inline-flex p-1 bg-navy-900/90 rounded-xl border border-white/10">
            <button
              type="button"
              onClick={() => setStayType('daily-stay')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                stayType === 'daily-stay'
                  ? 'bg-gold-500 text-navy-950 shadow-sm'
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              Daily Stay • ₹1,000/day
            </button>
            <button
              type="button"
              onClick={() => setStayType('refresh-room')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                stayType === 'refresh-room'
                  ? 'bg-gold-500 text-navy-950 shadow-sm'
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              Refresh Room • ₹100/1 hr
            </button>
          </div>
        </div>

        {/* Inputs Grid */}
        <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
          {/* Stay Type Field */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gold-300/90 mb-1.5">
              Stay Type
            </label>
            <div className="relative">
              <select
                value={stayType}
                onChange={(e) => setStayType(e.target.value)}
                className="w-full bg-navy-900/90 border border-white/15 focus:border-gold-400 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:ring-1 focus:ring-gold-400 transition-colors cursor-pointer appearance-none"
              >
                <option value="daily-stay" className="bg-navy-950 text-white">Daily Stay (₹1,000 / Day)</option>
                <option value="refresh-room" className="bg-navy-950 text-white">Refresh Room (₹100 / 1 Hour)</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>

          {/* Check-in Date */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gold-300/90 mb-1.5 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-gold-400" />
              Check-in Date
            </label>
            <input
              type="date"
              value={checkInDate}
              min={new Date().toISOString().split('T')[0]}
              onChange={(e) => setCheckInDate(e.target.value)}
              required
              className="w-full bg-navy-900/90 border border-white/15 focus:border-gold-400 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:ring-1 focus:ring-gold-400 transition-colors"
            />
          </div>

          {/* Check-out / Duration */}
          <div>
            {stayType === 'daily-stay' ? (
              <>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gold-300/90 mb-1.5 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-gold-400" />
                  Check-out Date
                </label>
                <input
                  type="date"
                  value={checkOutDate}
                  min={checkInDate}
                  onChange={(e) => setCheckOutDate(e.target.value)}
                  required
                  className="w-full bg-navy-900/90 border border-white/15 focus:border-gold-400 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:ring-1 focus:ring-gold-400 transition-colors"
                />
              </>
            ) : (
              <>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gold-300/90 mb-1.5 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-gold-400" />
                  Hourly Duration
                </label>
                <div className="relative">
                  <select
                    value={refreshDuration}
                    onChange={(e) => setRefreshDuration(e.target.value)}
                    className="w-full bg-navy-900/90 border border-white/15 focus:border-gold-400 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:ring-1 focus:ring-gold-400 transition-colors cursor-pointer appearance-none"
                  >
                    <option value="1 Hour (₹100)" className="bg-navy-950 text-white">1 Hour — ₹100</option>
                    <option value="2 Hours (₹200)" className="bg-navy-950 text-white">2 Hours — ₹200</option>
                    <option value="3 Hours (₹300)" className="bg-navy-950 text-white">3 Hours — ₹300</option>
                    <option value="Flexible / Transit" className="bg-navy-950 text-white">Flexible / Transit</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-400">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Guests & Submit Button */}
          <div className="flex gap-2">
            <div className="flex-1">
              <label className="block text-xs font-semibold uppercase tracking-wider text-gold-300/90 mb-1.5 flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-gold-400" />
                Guests
              </label>
              <div className="relative">
                <select
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full bg-navy-900/90 border border-white/15 focus:border-gold-400 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:ring-1 focus:ring-gold-400 transition-colors cursor-pointer appearance-none"
                >
                  <option value="1 Guest" className="bg-navy-950 text-white">1 Guest</option>
                  <option value="2 Guests" className="bg-navy-950 text-white">2 Guests</option>
                  <option value="3 Guests" className="bg-navy-950 text-white">3 Guests</option>
                  <option value="Family (4+ Guests)" className="bg-navy-950 text-white">Family (4+)</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2.5 text-gray-400">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="flex-1">
              <label className="block text-xs font-semibold uppercase tracking-wider text-transparent mb-1.5 hidden sm:block">
                Submit
              </label>
              <button
                type="submit"
                className="w-full h-[42px] bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-navy-950 font-bold px-3 rounded-xl text-sm shadow-md hover:shadow-gold-glow transition-all duration-200 flex items-center justify-center gap-1.5 transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>Check Availability</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
