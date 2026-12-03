import React from 'react';
import { MapPin, Phone, Navigation, Compass, ExternalLink, ShieldCheck } from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelData';

export default function Location() {
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    'Tittakudi, Cuddalore District, Tamil Nadu, India'
  )}`;

  return (
    <section id="location" className="py-20 sm:py-28 bg-navy-900 relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gold-500/15 border border-gold-500/30 text-gold-300 text-xs font-semibold tracking-wider uppercase mb-3.5">
            Convenient Transit Access
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            Find Us in Tittakudi
          </h2>
          <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
            Conveniently situated in Tittakudi town, Cuddalore District, providing quick and effortless access for regional travellers, motorists, and visiting families.
          </p>
        </div>

        {/* Location Grid: Info Card + Map Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Address Card */}
          <div className="lg:col-span-5 bg-navy-950 rounded-3xl p-6 sm:p-8 border border-white/10 shadow-elevated flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 pb-6 border-b border-white/10">
                <div className="w-12 h-12 rounded-xl bg-gold-500/15 border border-gold-500/30 text-gold-400 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-gold-400">
                    Hotel Address
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-white">
                    GUBERAN
                  </h3>
                </div>
              </div>

              {/* Address Details */}
              <div className="py-6 space-y-4 text-sm text-gray-300">
                <div className="space-y-1 text-base">
                  <p className="font-semibold text-white">Tittakudi,</p>
                  <p className="text-gray-300">Cuddalore District,</p>
                  <p className="text-gray-300">Tamil Nadu, India</p>
                </div>

                <div className="pt-4 border-t border-white/10 space-y-2.5">
                  <div className="flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-gold-400 flex-shrink-0" />
                    <div>
                      <span className="text-xs text-gray-400 block">Direct Contact:</span>
                      <a
                        href={`tel:${HOTEL_INFO.phone}`}
                        className="font-bold text-white hover:text-gold-300 transition-colors text-base"
                      >
                        {HOTEL_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 pt-1">
                    <span className="text-xs text-gray-400 font-medium">Proprietor:</span>
                    <span className="text-xs font-semibold text-gold-300 bg-navy-900 border border-white/10 px-2.5 py-0.5 rounded">
                      {HOTEL_INFO.owner}
                    </span>
                  </div>
                </div>

                <div className="bg-navy-900/90 p-3.5 rounded-xl border border-white/10 text-xs text-gray-300 leading-relaxed">
                  <span className="font-semibold text-gold-200 block mb-1">Local Landmark & Access:</span>
                  Centrally positioned within Tittakudi with simple road connectivity and dedicated vehicle parking.
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 space-y-3">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-navy-950 font-bold py-3.5 px-6 rounded-xl text-sm shadow-md hover:shadow-gold-glow transition-all"
              >
                <Navigation className="w-4 h-4" />
                <span>Get Directions</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-80" />
              </a>

              <a
                href={`tel:${HOTEL_INFO.phone}`}
                className="w-full inline-flex items-center justify-center gap-2 bg-navy-900 hover:bg-navy-850 text-white font-semibold py-3 px-6 rounded-xl text-sm transition-colors border border-gold-500/30 hover:border-gold-400/60"
              >
                <Phone className="w-4 h-4 text-gold-400" />
                <span>Call Front Desk: {HOTEL_INFO.phone}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Embedded Map Area */}
          <div className="lg:col-span-7 bg-navy-950 rounded-3xl overflow-hidden border border-white/10 shadow-elevated flex flex-col min-h-[420px]">
            {/* Map Top Bar */}
            <div className="bg-navy-950 text-white px-5 py-3.5 flex items-center justify-between border-b border-gold-500/20">
              <div className="flex items-center gap-2 text-xs font-semibold text-gold-300">
                <Compass className="w-4 h-4 text-gold-400" />
                <span>Tittakudi Town Area • Tamil Nadu</span>
              </div>
              <span className="text-[11px] text-gray-400">
                Interactive Map View
              </span>
            </div>

            {/* Responsive Map Embed */}
            <div className="relative flex-1 w-full min-h-[360px] bg-navy-900">
              <iframe
                title="Guberan Hotel Location in Tittakudi, Cuddalore District"
                src="https://maps.google.com/maps?q=Tittakudi%2C%20Cuddalore%20District%2C%20Tamil%20Nadu&t=&z=13&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0 absolute inset-0 filter saturate-[0.9] contrast-[1.02]"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            
            {/* Map Footnote */}
            <div className="bg-navy-950 px-5 py-2.5 text-[11px] text-gray-400 flex items-center justify-between border-t border-white/10">
              <span>Coordinates & exact street details can be confirmed via phone before arrival.</span>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold-300 font-semibold hover:underline"
              >
                Open in Google Maps ↗
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
