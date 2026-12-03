import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, CalendarCheck } from 'lucide-react';
import Logo from './Logo';
import { HOTEL_INFO } from '../data/hotelData';

export default function Navbar({ onOpenBooking }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Rooms', href: '#rooms' },
    { name: 'Facilities', href: '#facilities' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'About', href: '#about' },
    { name: 'Location', href: '#location' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Track active section for nav highlight
      const sections = ['home', 'rooms', 'facilities', 'gallery', 'about', 'location', 'contact'];
      const scrollPosition = window.scrollY + 120;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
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
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-navy-950/95 backdrop-blur-md shadow-premium border-b border-gold-500/20 py-3'
            : 'bg-gradient-to-b from-navy-950/90 via-navy-950/60 to-transparent py-4 sm:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Brand Logo */}
            <a 
              href="#home" 
              onClick={(e) => handleNavClick(e, '#home')}
              className="flex items-center group transition-transform active:scale-98"
            >
              <Logo variant="light" size="sm" showTagline={true} />
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.replace('#', '');
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200 relative ${
                      isActive
                        ? 'text-gold-300 font-semibold bg-white/5'
                        : 'text-gray-200 hover:text-gold-300 hover:bg-white/5'
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <span className="absolute bottom-0.5 left-3.5 right-3.5 h-0.5 bg-gradient-to-r from-gold-400 to-gold-600 rounded-full"></span>
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Right CTAs */}
            <div className="hidden sm:flex items-center gap-3.5">
              <a
                href={`tel:${HOTEL_INFO.phone}`}
                className="hidden xl:inline-flex items-center gap-2 text-xs font-semibold text-gray-200 hover:text-gold-300 px-3 py-2 rounded-lg border border-white/10 hover:border-gold-500/40 transition-colors"
                title="Call Front Desk"
              >
                <Phone className="w-3.5 h-3.5 text-gold-400" />
                <span>{HOTEL_INFO.phoneDisplay}</span>
              </a>

              <button
                onClick={() => onOpenBooking()}
                type="button"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-navy-950 font-semibold px-4 sm:px-5 py-2.5 rounded-lg text-sm shadow-md hover:shadow-gold-glow transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <CalendarCheck className="w-4 h-4" />
                <span>Book / Enquire</span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex sm:hidden items-center gap-2">
              <button
                onClick={() => onOpenBooking()}
                type="button"
                className="bg-gold-500 text-navy-950 font-semibold px-3 py-1.5 rounded-md text-xs"
              >
                Book
              </button>
              
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                type="button"
                aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileMenuOpen}
                className="p-2 rounded-lg text-gray-200 hover:text-white hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-gold-400"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      <div
        className={`fixed inset-0 z-50 lg:hidden transition-all duration-300 ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Backdrop */}
        <div 
          className="absolute inset-0 bg-navy-950/80 backdrop-blur-sm"
          onClick={() => setMobileMenuOpen(false)}
        />

        {/* Drawer Menu */}
        <div
          className={`absolute top-0 right-0 w-4/5 max-w-sm h-full bg-navy-950 border-l border-gold-500/20 shadow-2xl p-6 flex flex-col justify-between transition-transform duration-300 transform ${
            mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div>
            <div className="flex items-center justify-between pb-6 border-b border-white/10">
              <Logo variant="light" size="sm" showTagline={false} />
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 text-gray-400 hover:text-white rounded-lg hover:bg-white/10"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="mt-6 flex flex-col space-y-1">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.replace('#', '');
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`px-4 py-3 rounded-lg text-base font-medium flex items-center justify-between transition-colors ${
                      isActive
                        ? 'bg-gold-500/10 text-gold-300 font-semibold border-l-4 border-gold-400'
                        : 'text-gray-300 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <span>{link.name}</span>
                    <span className="text-xs text-gold-400/60">→</span>
                  </a>
                );
              })}
            </nav>
          </div>

          <div className="pt-6 border-t border-white/10 space-y-3">
            <a
              href={`tel:${HOTEL_INFO.phone}`}
              className="w-full flex items-center justify-center gap-2.5 py-3 rounded-xl border border-gold-500/40 text-gold-300 hover:bg-gold-500/10 font-semibold text-sm transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>Call: {HOTEL_INFO.phoneDisplay}</span>
            </a>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-gold-500 to-gold-600 text-navy-950 font-bold text-sm shadow-md transition-all active:scale-98"
            >
              <CalendarCheck className="w-4 h-4" />
              <span>Book / Enquire Now</span>
            </button>
            
            <p className="text-center text-xs text-gray-400 pt-1">
              Owner: {HOTEL_INFO.owner} • Tittakudi
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
