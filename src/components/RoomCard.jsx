import React from 'react';
import { Check, Clock, Calendar, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';

export default function RoomCard({ room, onSelectRoom }) {
  const isDaily = room.id === 'daily-stay';

  return (
    <div className="group relative bg-navy-950 rounded-2xl sm:rounded-3xl overflow-hidden border border-white/10 hover:border-gold-400/70 shadow-elevated hover:shadow-gold-glow transition-all duration-300 flex flex-col justify-between transform hover:-translate-y-1">
      {/* Popular / Highlight Badge */}
      {room.popular && (
        <div className="absolute top-4 right-4 z-20">
          <span className="inline-flex items-center gap-1.5 bg-navy-950/90 text-gold-300 text-xs font-semibold px-3 py-1.5 rounded-full border border-gold-500/40 shadow-lg backdrop-blur-md">
            <Sparkles className="w-3 h-3 text-gold-400" />
            {room.badge}
          </span>
        </div>
      )}

      {!room.popular && room.badge && (
        <div className="absolute top-4 right-4 z-20">
          <span className="inline-flex items-center gap-1.5 bg-gold-500 text-navy-950 text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg">
            <Clock className="w-3 h-3" />
            {room.badge}
          </span>
        </div>
      )}

      {/* Top Media & Image */}
      <div>
        <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-navy-900">
          <img
            src={room.image}
            alt={room.alt}
            loading="lazy"
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
          
          {/* Price Overlay Banner */}
          <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white">
            <div>
              <span className="text-xs uppercase tracking-wider text-gold-300 font-semibold block mb-0.5">
                Transparent Tariff
              </span>
              <div className="flex items-baseline gap-1.5">
                <span className="font-serif text-3xl sm:text-4xl font-bold text-white tracking-tight">
                  {room.priceDisplay}
                </span>
                <span className="text-sm font-medium text-gray-200">
                  {room.rateSuffix}
                </span>
              </div>
            </div>

            <div className="text-right">
              <span className="text-[11px] uppercase tracking-wider bg-navy-950/75 backdrop-blur-md px-2.5 py-1 rounded-md text-gold-200 font-medium border border-gold-500/30">
                {room.type}
              </span>
            </div>
          </div>
        </div>

        {/* Room Info Body */}
        <div className="p-6 sm:p-7">
          <h3 className="font-serif text-2xl font-bold text-white mb-2.5 group-hover:text-gold-300 transition-colors">
            {room.name}
          </h3>

          <p className="text-sm text-gray-300 leading-relaxed mb-6">
            {room.description}
          </p>

          {/* Key Checklist Features requested by prompt */}
          <div className="mb-6 pb-6 border-b border-white/10">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-gold-300/80 mb-3">
              Room Highlights
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {room.features.map((feature, idx) => (
                <li key={idx} className="flex items-center gap-2 text-xs sm:text-sm text-gray-200">
                  <div className="w-5 h-5 rounded-full bg-gold-500/15 text-gold-400 border border-gold-500/30 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  </div>
                  <span className="font-medium">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Ideal for note */}
          <div className="bg-navy-900/90 rounded-xl p-3.5 border border-white/10 text-xs text-gray-300 mb-6 flex items-start gap-2.5">
            <ShieldCheck className="w-4 h-4 text-gold-400 flex-shrink-0 mt-0.5" />
            <div>
              <strong className="font-semibold text-gold-200">Ideal for: </strong>
              <span>{room.idealFor}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer CTA */}
      <div className="px-6 pb-6 sm:px-7 sm:pb-7 pt-0">
        <button
          onClick={() => onSelectRoom(room)}
          type="button"
          className={`w-full py-3.5 px-6 rounded-xl font-bold text-sm transition-all duration-200 flex items-center justify-center gap-2 shadow-sm ${
            isDaily
              ? 'bg-gradient-to-r from-gold-500 via-gold-400 to-gold-500 hover:from-gold-400 hover:to-gold-300 text-navy-950 shadow-md hover:shadow-gold-glow'
              : 'bg-navy-850 hover:bg-navy-800 text-white border border-gold-500/40 hover:border-gold-400'
          }`}
        >
          <span>{room.ctaText}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
