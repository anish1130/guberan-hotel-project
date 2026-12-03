import React, { useState } from 'react';
import { 
  Wifi, 
  Wind, 
  BedDouble, 
  Droplets, 
  BellRing, 
  Headset, 
  Tv, 
  Flame, 
  Car, 
  Sparkles, 
  ShieldCheck, 
  Users,
  CheckCircle2
} from 'lucide-react';
import { FACILITIES_DATA } from '../data/hotelData';

// Dynamic icon resolver mapping icon names to Lucide components
const iconMap = {
  Wifi,
  Wind,
  BedDouble,
  Droplets,
  BellRing,
  Headset,
  Tv,
  Flame,
  Car,
  Sparkles,
  ShieldCheck,
  Users
};

export default function Facilities() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Comfort', 'Hygiene', 'Service', 'Privacy', 'Convenience'];

  const filteredFacilities = selectedCategory === 'All'
    ? FACILITIES_DATA
    : FACILITIES_DATA.filter((f) => f.category === selectedCategory);

  return (
    <section id="facilities" className="py-20 sm:py-28 bg-navy-950 relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gold-500/15 border border-gold-500/30 text-gold-300 text-xs font-semibold tracking-wider uppercase mb-3.5 shadow-sm">
            Thoughtfully Provided Amenities
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            Guest Facilities & Essentials
          </h2>
          <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
            Everything you need for a restful, secure, and hassle-free stay in Tittakudi. Carefully maintained to provide maximum comfort for individual guests and families.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                selectedCategory === cat
                  ? 'bg-gold-500 text-navy-950 shadow-md border border-gold-400'
                  : 'bg-navy-900 text-gray-200 hover:bg-navy-850 hover:text-gold-300 border border-white/10'
              }`}
            >
              {cat === 'All' ? 'All Facilities (12)' : cat}
            </button>
          ))}
        </div>

        {/* Facilities Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredFacilities.map((facility) => {
            const IconComponent = iconMap[facility.icon] || Sparkles;
            return (
              <div
                key={facility.id}
                className="bg-navy-900/90 rounded-2xl p-6 border border-white/10 hover:border-gold-400/60 shadow-elevated hover:shadow-gold-glow transition-all duration-300 group flex flex-col justify-between transform hover:-translate-y-1"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-gold-500/15 group-hover:bg-gold-500 text-gold-400 group-hover:text-navy-950 border border-gold-500/20 flex items-center justify-center mb-5 transition-colors duration-300 shadow-sm">
                    <IconComponent className="w-6 h-6 stroke-[1.8]" />
                  </div>

                  <div className="flex items-center justify-between mb-2 gap-2">
                    <h3 className="font-serif text-lg font-bold text-white group-hover:text-gold-300 transition-colors">
                      {facility.name}
                    </h3>
                    <span className="text-[10px] font-medium uppercase tracking-wider text-gold-300/80 bg-navy-950 px-2 py-0.5 rounded border border-white/10">
                      {facility.category}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                    {facility.description}
                  </p>
                </div>

                <div className="mt-4 pt-4 border-t border-white/10 flex items-center gap-1.5 text-xs font-medium text-emerald-400">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Available & Maintained</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Honest Assurance Note */}
        <div className="mt-14 max-w-2xl mx-auto text-center">
          <p className="text-xs text-gray-400 leading-relaxed">
            * All listed facilities are genuinely maintained on-premise at Guberan Hotel, Tittakudi. For any specific room requirement or accessibility need, our front desk is ready to assist.
          </p>
        </div>
      </div>
    </section>
  );
}
