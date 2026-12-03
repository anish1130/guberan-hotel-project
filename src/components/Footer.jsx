import React from 'react';
import { MapPin, Phone, User, ShieldCheck, Heart } from 'lucide-react';
import Logo from './Logo';
import { HOTEL_INFO } from '../data/hotelData';

export default function Footer({ onOpenBooking }) {
  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Rooms', href: '#rooms' },
    { name: 'Facilities', href: '#facilities' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'About', href: '#about' },
    { name: 'Location', href: '#location' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const navOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="bg-navy-950 text-white border-t border-gold-500/20 pt-16 pb-12 relative overflow-hidden">
      {/* Top subtle glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-gold-500/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-white/10">
          
          {/* Brand Col */}
          <div className="lg:col-span-4 space-y-4">
            <Logo variant="light" size="md" showTagline={true} />
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm mt-3">
              A comfortable and welcoming hotel in Tittakudi, Cuddalore District, providing clean, respectful, and transparent hourly and daily stays.
            </p>
            <div className="pt-2">
              <span className="text-xs uppercase tracking-wider text-gold-400 font-semibold block mb-1">
                Hotel Philosophy
              </span>
              <p className="font-serif italic text-gold-200 text-sm">
                "{HOTEL_INFO.tagline}"
              </p>
            </div>
          </div>

          {/* Quick Links Col */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gold-400">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="text-sm text-gray-300 hover:text-gold-300 hover:translate-x-1 transition-all inline-block"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Pricing & Stay Types */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gold-400">
              Room Tariff
            </h4>
            <div className="space-y-3 text-sm">
              <div className="bg-navy-900/90 p-3 rounded-xl border border-white/5">
                <span className="text-xs text-gray-400 block">Refresh Room</span>
                <span className="font-bold text-gold-300">₹100 / 1 Hour</span>
              </div>
              <div className="bg-navy-900/90 p-3 rounded-xl border border-white/5">
                <span className="text-xs text-gray-400 block">Daily Stay</span>
                <span className="font-bold text-gold-300">₹1,000 / Day</span>
              </div>
            </div>
          </div>

          {/* Contact Col */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gold-400">
              Hotel Information
            </h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold-400 flex-shrink-0 mt-0.5" />
                <span>
                  {HOTEL_INFO.location.town}, {HOTEL_INFO.location.district}, {HOTEL_INFO.location.state}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <a
                  href={`tel:${HOTEL_INFO.phone}`}
                  className="font-bold text-white hover:text-gold-300 transition-colors"
                >
                  {HOTEL_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <User className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <span>
                  Owner: <strong className="text-white">{HOTEL_INFO.owner}</strong>
                </span>
              </li>
            </ul>

            <div className="pt-2">
              <button
                onClick={() => onOpenBooking()}
                type="button"
                className="w-full bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold py-2.5 px-4 rounded-xl text-xs transition-colors shadow-sm"
              >
                Book / Enquire Online
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <p>© 2026 Guberan. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <span>Tittakudi, Cuddalore District, Tamil Nadu</span>
            <span className="w-1 h-1 rounded-full bg-gold-400"></span>
            <span className="text-gold-300/80">Managed by Thennarasu</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
