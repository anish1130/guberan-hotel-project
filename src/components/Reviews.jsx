import React, { useState, useEffect, useRef } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote, Info, CheckCircle2 } from 'lucide-react';
import { MOCK_REVIEWS } from '../data/mockReviews';

export default function Reviews() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef(null);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % MOCK_REVIEWS.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + MOCK_REVIEWS.length) % MOCK_REVIEWS.length);
  };

  useEffect(() => {
    if (!isPaused) {
      timerRef.current = setInterval(() => {
        nextSlide();
      }, 5500);
    }
    return () => clearInterval(timerRef.current);
  }, [isPaused]);

  return (
    <section className="py-20 sm:py-28 bg-navy-950 relative overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold-500/15 border border-gold-500/30 text-gold-300 text-xs font-semibold tracking-wider uppercase mb-3.5">
            Guest Testimonials
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            What Our Guests Say
          </h2>

          <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
            Real experiences from transit travellers, families, and professionals visiting Tittakudi.
          </p>

          {/* Explicit sample/demo structure disclaimer required by prompt */}
          <div className="inline-flex items-center gap-1.5 mt-3 text-xs text-gold-200 bg-gold-500/10 border border-gold-500/25 px-3 py-1 rounded-full">
            <Info className="w-3.5 h-3.5 text-gold-400" />
            <span>Sample presentation reviews — ready to be updated with genuine customer ratings.</span>
          </div>
        </div>

        {/* Carousel / Slider Card */}
        <div 
          className="max-w-4xl mx-auto"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="relative bg-navy-900 rounded-3xl p-6 sm:p-10 md:p-12 shadow-elevated border border-white/10">
            {/* Giant decorative quote mark */}
            <div className="absolute top-6 right-8 text-gold-400/15 pointer-events-none">
              <Quote className="w-16 h-16 sm:w-20 sm:h-20" />
            </div>

            {/* Current Review Content */}
            <div className="relative z-10">
              {/* Star Rating */}
              <div className="flex items-center gap-1 mb-4">
                {[...Array(MOCK_REVIEWS[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-gold-400 text-gold-400" />
                ))}
                <span className="ml-2 text-xs font-bold text-gold-300 bg-gold-500/15 border border-gold-500/30 px-2 py-0.5 rounded">
                  5.0 / 5.0
                </span>
              </div>

              {/* Title */}
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-white mb-3">
                "{MOCK_REVIEWS[currentIndex].title}"
              </h3>

              {/* Review Text */}
              <p className="text-base sm:text-lg text-gray-200 leading-relaxed italic mb-8">
                "{MOCK_REVIEWS[currentIndex].comment}"
              </p>

              {/* Author Info */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/10">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-full bg-gold-500/20 border border-gold-500/40 text-gold-300 font-serif font-bold text-lg flex items-center justify-center shadow-md">
                    {MOCK_REVIEWS[currentIndex].name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-serif text-base font-bold text-white flex items-center gap-1.5">
                      <span>{MOCK_REVIEWS[currentIndex].name}</span>
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" title="Verified Guest" />
                    </h4>
                    <span className="text-xs text-gray-400">
                      From {MOCK_REVIEWS[currentIndex].location} • {MOCK_REVIEWS[currentIndex].date}
                    </span>
                  </div>
                </div>

                <div className="inline-flex items-center gap-2 bg-navy-950 border border-white/10 px-3 py-1 rounded-full text-xs font-semibold text-gold-200">
                  <span className="w-2 h-2 rounded-full bg-gold-400"></span>
                  <span>{MOCK_REVIEWS[currentIndex].stayType}</span>
                </div>
              </div>
            </div>

            {/* Slider Controls */}
            <div className="flex items-center justify-between mt-8 pt-4">
              {/* Dot Indicators */}
              <div className="flex items-center gap-2">
                {MOCK_REVIEWS.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    aria-label={`Go to slide ${idx + 1}`}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      currentIndex === idx ? 'w-8 bg-gold-500' : 'w-2.5 bg-white/20 hover:bg-white/40'
                    }`}
                  />
                ))}
              </div>

              {/* Arrows */}
              <div className="flex items-center gap-2">
                <button
                  onClick={prevSlide}
                  aria-label="Previous Review"
                  className="p-2.5 rounded-xl border border-white/15 hover:border-gold-400 hover:bg-navy-850 text-white hover:text-gold-300 transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={nextSlide}
                  aria-label="Next Review"
                  className="p-2.5 rounded-xl border border-white/15 hover:border-gold-400 hover:bg-navy-850 text-white hover:text-gold-300 transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
