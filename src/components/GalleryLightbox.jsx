import React, { useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

export default function GalleryLightbox({
  images,
  currentIndex,
  isOpen,
  onClose,
  onNext,
  onPrev
}) {
  const handleKeyDown = useCallback(
    (e) => {
      if (!isOpen) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNext();
      if (e.key === 'ArrowLeft') onPrev();
    },
    [isOpen, onClose, onNext, onPrev]
  );

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, handleKeyDown]);

  if (!isOpen || currentIndex === null || !images[currentIndex]) return null;

  const currentImage = images[currentIndex];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/95 backdrop-blur-md animate-fade-in select-none">
      {/* Top Bar Controls */}
      <div className="absolute top-0 left-0 right-0 p-4 sm:p-6 flex items-center justify-between z-10 text-white">
        <div className="flex items-center gap-3">
          <span className="font-serif text-base sm:text-lg font-bold text-gold-300">
            {currentImage.title}
          </span>
          <span className="text-xs bg-white/10 px-2.5 py-1 rounded-md text-gray-300">
            {currentIndex + 1} of {images.length}
          </span>
        </div>

        <button
          onClick={onClose}
          aria-label="Close Lightbox"
          className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white hover:text-gold-300 transition-colors focus:outline-none focus:ring-2 focus:ring-gold-400"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Main Image Container */}
      <div className="relative max-w-6xl max-h-[85vh] w-full mx-4 sm:mx-8 flex items-center justify-center">
        <img
          src={currentImage.image}
          alt={currentImage.title}
          className="max-h-[80vh] w-auto max-w-full object-contain rounded-xl shadow-2xl border border-white/10"
        />

        {/* Caption */}
        <div className="absolute bottom-[-45px] left-0 right-0 text-center px-4">
          <p className="text-xs sm:text-sm text-gray-300 max-w-xl mx-auto">
            {currentImage.description}
          </p>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onPrev();
        }}
        aria-label="Previous Image"
        className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-navy-900/80 hover:bg-navy-900 text-white hover:text-gold-300 border border-white/10 shadow-lg transition-colors focus:outline-none focus:ring-2 focus:ring-gold-400"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        onClick={(e) => {
          e.stopPropagation();
          onNext();
        }}
        aria-label="Next Image"
        className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-navy-900/80 hover:bg-navy-900 text-white hover:text-gold-300 border border-white/10 shadow-lg transition-colors focus:outline-none focus:ring-2 focus:ring-gold-400"
      >
        <ChevronRight className="w-6 h-6" />
      </button>
    </div>
  );
}
