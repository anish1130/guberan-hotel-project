import React from 'react';

export default function Logo({ 
  variant = 'light', // 'light' (for dark navy bg) | 'dark' (for white/cream bg) | 'gold'
  showTagline = true, 
  size = 'md',
  className = '' 
}) {
  const isLight = variant === 'light';
  
  // Icon dimensions
  const iconSizes = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-14 h-14'
  };

  const titleSizes = {
    sm: 'text-lg tracking-[0.15em]',
    md: 'text-xl tracking-[0.18em]',
    lg: 'text-2xl sm:text-3xl tracking-[0.2em]'
  };

  const taglineSizes = {
    sm: 'text-[9px] tracking-[0.22em]',
    md: 'text-[10px] tracking-[0.25em]',
    lg: 'text-xs tracking-[0.28em]'
  };

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Hotel Crest Icon */}
      <div className={`relative flex-shrink-0 ${iconSizes[size] || iconSizes.md}`}>
        <svg 
          viewBox="0 0 100 100" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full drop-shadow-sm"
          aria-label="Guberan Hotel Emblem"
        >
          {/* Subtle Outer Diamond / Shield Border */}
          <rect 
            x="6" 
            y="6" 
            width="88" 
            height="88" 
            rx="16" 
            fill={isLight ? '#0F1A33' : '#FFFFFF'} 
            stroke="#C5A038" 
            strokeWidth="2.5"
          />
          <rect 
            x="11" 
            y="11" 
            width="78" 
            height="78" 
            rx="11" 
            fill="none" 
            stroke="#C5A038" 
            strokeWidth="0.8" 
            strokeOpacity="0.4"
          />

          {/* Architectural Coronet / Crown Peak */}
          <path 
            d="M50 19 L54 26 L64 26 L56 31 L59 39 L50 34 L41 39 L44 31 L36 26 L46 26 Z" 
            fill="#D4AF37" 
          />

          {/* Elegant Stylized Guberan 'G' */}
          <path 
            d="M66 45 C62.5 39.5 56.5 36.5 48.5 36.5 C36 36.5 28 46 28 58.5 C28 71 36.5 80.5 49 80.5 C61 80.5 67 74 68.5 64.5 L50 64.5 L50 57.5 L75.5 57.5 C76 65.5 72 75 63.5 81.5 C57.5 86 49 87.5 41.5 85.5 C28.5 81.5 21 70 21 57.5 C21 43.5 30.5 31.5 46.5 29.5 C55.5 28.5 64 32 69 39 Z" 
            fill={isLight ? '#F7F1D9' : '#0B1325'}
          />

          {/* Gold Accent Pillar / Crossbar */}
          <rect x="49" y="58" width="18" height="5.5" rx="1.5" fill="#C5A038" />
          
          {/* Subtle corner studs */}
          <circle cx="16" cy="16" r="1.5" fill="#C5A038" />
          <circle cx="84" cy="16" r="1.5" fill="#C5A038" />
          <circle cx="16" cy="84" r="1.5" fill="#C5A038" />
          <circle cx="84" cy="84" r="1.5" fill="#C5A038" />
        </svg>
      </div>

      {/* Brand Typography */}
      <div className="flex flex-col justify-center text-left">
        <div className="flex items-center gap-1.5">
          <span 
            className={`font-serif font-bold uppercase transition-colors duration-200 ${titleSizes[size] || titleSizes.md} ${
              isLight ? 'text-white' : 'text-navy-950'
            }`}
          >
            GUBERAN
          </span>
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-gold-400"></span>
        </div>

        {showTagline && (
          <span 
            className={`font-sans font-medium uppercase transition-colors duration-200 ${taglineSizes[size] || taglineSizes.md} ${
              isLight ? 'text-gold-300/90' : 'text-gold-700'
            }`}
          >
            Comfort • Privacy • Hospitality
          </span>
        )}
      </div>
    </div>
  );
}
