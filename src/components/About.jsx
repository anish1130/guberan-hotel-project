import React from 'react';
import { ShieldCheck, Clock, Award, Phone, CheckCircle2 } from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelData';

export default function About({ onOpenBooking }) {
  return (
    <section id="about" className="py-20 sm:py-28 bg-navy-950 relative overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Image with Premium Frame & Badge */}
          <div className="lg:col-span-6 relative">
            <div className="relative isolate mx-auto max-w-lg lg:max-w-none">
              {/* Decorative background accent border */}
              <div className="absolute -top-4 -left-4 w-full h-full border-2 border-gold-400/40 rounded-3xl z-0 hidden sm:block" />
              
              {/* Main Image */}
              <div className="relative z-10 rounded-2xl sm:rounded-3xl overflow-hidden shadow-premium bg-navy-900 aspect-[4/3] sm:aspect-[16/11] border border-white/10">
                <img
                  src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80"
                  alt="Guberan Hotel Reception & Stay Environment"
                  loading="lazy"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent" />
              </div>

              {/* Floating Owner Badge */}
              <div className="relative sm:absolute z-20 mt-4 sm:mt-0 sm:-bottom-6 sm:right-6 bg-navy-900 text-white p-4 sm:p-5 rounded-2xl border border-gold-500/40 shadow-2xl max-w-[260px]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gold-500/20 text-gold-400 flex items-center justify-center font-serif font-bold text-lg">
                    T
                  </div>
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-gold-300 font-semibold block">
                      Proprietor & Host
                    </span>
                    <h4 className="font-serif text-base font-bold text-white">
                      Thennarasu
                    </h4>
                  </div>
                </div>
                <p className="text-xs text-gray-300 mt-2 leading-tight">
                  Dedicated to delivering genuine local hospitality in Tittakudi.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Content */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold-500/15 border border-gold-500/30 text-gold-300 text-xs font-semibold tracking-wider uppercase mb-4">
              Local Excellence • Honest Service
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
              Welcome to Guberan
            </h2>

            <div className="space-y-4 text-base text-gray-300 leading-relaxed font-normal">
              <p className="text-lg text-gold-100 font-medium">
                Guberan is a comfortable and welcoming hotel in Tittakudi, Cuddalore District, offering convenient short-stay and daily-stay options for guests.
              </p>

              <p>
                Managed by Thennarasu, Guberan focuses on providing guests with a comfortable, private and hassle-free stay. Whether you are driving across Tamil Nadu and looking for a clean space to freshen up, or staying overnight with family for functions, weddings, or business, we provide a reliable, well-kept environment.
              </p>

              <p>
                We believe hospitality begins with immaculate rooms, honest transparent pricing, and attentive personal care. With our flexible Refresh Room option (₹100 for 1 hour) alongside comfortable Daily Stay rooms (₹1,000 per day), we ensure every traveler finds the exact stay they need.
              </p>
            </div>

            {/* Feature Checklist */}
            <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-gray-100">
                <CheckCircle2 className="w-5 h-5 text-gold-400 flex-shrink-0" />
                <span>Prime Central Tittakudi Location</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm font-semibold text-gray-100">
                <CheckCircle2 className="w-5 h-5 text-gold-400 flex-shrink-0" />
                <span>Sanitized Rooms & Clean Linens</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm font-semibold text-gray-100">
                <CheckCircle2 className="w-5 h-5 text-gold-400 flex-shrink-0" />
                <span>Respectful, Private Atmosphere</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm font-semibold text-gray-100">
                <CheckCircle2 className="w-5 h-5 text-gold-400 flex-shrink-0" />
                <span>Direct Host Contact & Assistance</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                onClick={() => onOpenBooking()}
                type="button"
                className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-navy-950 font-bold px-6 py-3 rounded-xl text-sm transition-all shadow-md hover:shadow-gold-glow"
              >
                Reserve Your Room
              </button>

              <a
                href={`tel:${HOTEL_INFO.phone}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-gold-300 hover:text-gold-200 px-4 py-3 rounded-xl border border-gold-500/30 hover:bg-navy-900 transition-colors"
              >
                <Phone className="w-4 h-4 text-gold-400" />
                <span>Call Thennarasu: {HOTEL_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
