import React from 'react';
import { MapPin, ArrowDown, Sparkles, ShieldCheck } from 'lucide-react';
import BookingCard from './BookingCard';

export default function Hero({ onOpenBooking, onCheckAvailability }) {
  const handleScrollToRooms = (e) => {
    e.preventDefault();
    const roomsSection = document.getElementById('rooms');
    if (roomsSection) {
      const navOffset = 80;
      const elementPosition = roomsSection.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="relative isolate bg-navy-950 min-h-screen flex flex-col justify-between pt-28 sm:pt-32 pb-12 lg:pb-16 overflow-hidden">
      {/* Hero Background Image with Subtle Vignette & Gradient */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=2000&q=85"
          alt="Guberan Hotel Architecture & Stay Environment"
          className="w-full h-full object-cover object-center scale-105 filter brightness-[0.75] contrast-[1.05]"
        />
        {/* Cinematic Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/65 to-navy-950/80" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_25%,rgba(7,12,24,0.85)_100%)] opacity-80" />
        
        {/* Subtle decorative gold line pattern */}
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-gold-500/40 to-transparent" />
      </div>

      {/* Hero Content Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto text-center z-10">
        {/* Location Indicator */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-navy-900/80 border border-gold-500/40 text-gold-200 text-xs sm:text-sm font-medium backdrop-blur-md mb-6 animate-fade-in shadow-lg">
          <MapPin className="w-4 h-4 text-gold-400" />
          <span>📍 Tittakudi, Cuddalore District</span>
          <span className="w-1 h-1 rounded-full bg-gold-400"></span>
          <span className="text-gray-300 hidden sm:inline">Tamil Nadu, India</span>
        </div>

        {/* Main Hotel Heading */}
        <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-[0.12em] uppercase text-white mb-3 sm:mb-4 drop-shadow-md">
          <span className="gold-gradient-text">GUBERAN</span>
        </h1>

        {/* Secondary Heading / Tagline */}
        <p className="font-serif text-lg sm:text-2xl md:text-3xl text-gold-200/95 font-medium tracking-[0.08em] mb-4 sm:mb-6">
          Comfort. Privacy. Hospitality.
        </p>

        {/* Description */}
        <p className="max-w-2xl mx-auto text-base sm:text-lg text-gray-200 leading-relaxed font-normal mb-8 sm:mb-10 text-balance">
          A comfortable and welcoming stay in the heart of Tittakudi. Offering thoughtfully maintained hourly refresh rooms and full-day stays for travellers, families, and guests.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 sm:mb-16">
          <button
            onClick={() => onOpenBooking()}
            type="button"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-gold-500 via-gold-400 to-gold-500 hover:from-gold-400 hover:to-gold-300 text-navy-950 font-bold px-8 py-3.5 rounded-xl text-base shadow-xl hover:shadow-gold-glow transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0"
          >
            <Sparkles className="w-4 h-4" />
            <span>Book a Room</span>
          </button>

          <a
            href="#rooms"
            onClick={handleScrollToRooms}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-7 py-3.5 rounded-xl text-base border border-white/20 hover:border-gold-400/50 backdrop-blur-md transition-all duration-300"
          >
            <span>Explore Rooms</span>
            <ArrowDown className="w-4 h-4 text-gold-400" />
          </a>
        </div>

        {/* Trust Badges */}
        <div className="hidden sm:flex items-center justify-center gap-6 md:gap-10 text-xs text-gray-300 tracking-wider uppercase mb-8">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-gold-400" />
            <span>Clean & Sanitized</span>
          </div>
          <span className="w-1 h-1 rounded-full bg-gold-400/60"></span>
          <div className="flex items-center gap-2">
            <span className="text-gold-400 font-bold">₹100</span>
            <span>Refresh Room (1 Hour)</span>
          </div>
          <span className="w-1 h-1 rounded-full bg-gold-400/60"></span>
          <div className="flex items-center gap-2">
            <span className="text-gold-400 font-bold">₹1,000</span>
            <span>Daily Stay</span>
          </div>
        </div>
      </div>

      {/* Floating Booking / Availability Card */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-20">
        <BookingCard onCheckAvailability={onCheckAvailability} />
      </div>
    </section>
  );
}
