import React from 'react';
import { Sparkles, CircleDollarSign, MapPin, HeartHandshake, ArrowUpRight } from 'lucide-react';
import { WHY_CHOOSE_US } from '../data/hotelData';

const iconMap = {
  Sparkles,
  CircleDollarSign,
  MapPin,
  HeartHandshake
};

export default function WhyChooseUs({ onOpenBooking }) {
  return (
    <section className="py-20 sm:py-28 bg-navy-900 text-white relative overflow-hidden border-t border-white/5">
      {/* Subtle background ambient gradients */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-navy-800/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gold-500/15 border border-gold-500/30 text-gold-300 text-xs font-semibold tracking-wider uppercase mb-3.5">
              The Guberan Promise
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
              Why Choose Guberan
            </h2>
            <p className="text-gray-300 mt-4 text-base sm:text-lg leading-relaxed">
              We focus on the fundamentals that matter most to our guests: immaculate cleanliness, truthful pricing, and warm, respectful service in Tittakudi.
            </p>
          </div>

          <button
            onClick={() => onOpenBooking()}
            type="button"
            className="inline-flex items-center gap-2 text-sm font-semibold text-gold-300 hover:text-gold-200 border-b border-gold-400/50 pb-1 hover:border-gold-300 transition-all self-start md:self-auto"
          >
            <span>Plan your stay with us</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* 4 Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {WHY_CHOOSE_US.map((item, idx) => {
            const IconComponent = iconMap[item.icon] || Sparkles;
            return (
              <div
                key={item.id}
                className="bg-navy-950/90 border border-white/10 hover:border-gold-500/50 rounded-2xl p-6 sm:p-7 transition-all duration-300 hover:bg-navy-950 group flex flex-col justify-between transform hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-gold-500/15 text-gold-400 border border-gold-500/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="font-serif text-2xl font-bold text-white/20 group-hover:text-gold-400/30 transition-colors">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl font-bold text-white mb-2.5 group-hover:text-gold-200 transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-sm text-gray-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 text-xs font-medium text-gold-300/90 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-400"></span>
                  <span>{item.highlight}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
