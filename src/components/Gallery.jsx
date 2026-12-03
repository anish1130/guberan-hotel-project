import React, { useState } from 'react';
import { Maximize2, Image as ImageIcon } from 'lucide-react';
import { GALLERY_IMAGES } from '../data/hotelData';
import GalleryLightbox from './GalleryLightbox';

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const categories = ['All', 'Rooms', 'Lobby', 'Exterior', 'Amenities'];

  const filteredImages = activeFilter === 'All'
    ? GALLERY_IMAGES
    : GALLERY_IMAGES.filter((img) => img.category === activeFilter);

  const handleOpenLightbox = (image) => {
    const indexInAll = GALLERY_IMAGES.findIndex((item) => item.id === image.id);
    setLightboxIndex(indexInAll !== -1 ? indexInAll : 0);
    setIsLightboxOpen(true);
  };

  const handleNext = () => {
    setLightboxIndex((prev) => (prev + 1) % GALLERY_IMAGES.length);
  };

  const handlePrev = () => {
    setLightboxIndex((prev) => (prev - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length);
  };

  return (
    <section id="gallery" className="py-20 sm:py-28 bg-navy-900 relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gold-500/15 border border-gold-500/30 text-gold-300 text-xs font-semibold tracking-wider uppercase mb-3.5">
            Visual Experience
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            Hotel Gallery & Spaces
          </h2>
          <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
            Take a visual tour of our hotel exterior, reception, bedrooms, bathrooms, and parking. Clean, comfortable, and well-maintained.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                activeFilter === cat
                  ? 'bg-gold-500 text-navy-950 shadow-md border border-gold-400'
                  : 'bg-navy-950 text-gray-200 hover:bg-navy-850 hover:text-gold-300 border border-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredImages.map((img, idx) => {
            // Span large for first image and fifth image for visual interest
            const isLarge = idx === 0 || idx === 4;
            return (
              <div
                key={img.id}
                onClick={() => handleOpenLightbox(img)}
                className={`group relative rounded-2xl overflow-hidden cursor-pointer border border-white/10 hover:border-gold-400/60 shadow-elevated hover:shadow-gold-glow transition-all duration-300 bg-navy-950 ${
                  isLarge ? 'sm:col-span-2 sm:row-span-1' : ''
                } h-64 sm:h-72`}
              >
                <img
                  src={img.image}
                  alt={img.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                />

                {/* Dark Overlay on Hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/30 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300 flex flex-col justify-between p-5" />

                {/* Top Category Tag */}
                <div className="absolute top-4 left-4 z-10">
                  <span className="text-[11px] font-semibold tracking-wider uppercase bg-navy-950/80 backdrop-blur-md text-gold-300 px-2.5 py-1 rounded-md border border-gold-500/30">
                    {img.category}
                  </span>
                </div>

                {/* Zoom Icon Button */}
                <div className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:scale-100 scale-90">
                  <Maximize2 className="w-4 h-4" />
                </div>

                {/* Bottom Details */}
                <div className="absolute bottom-4 left-4 right-4 z-10">
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-white mb-1 group-hover:text-gold-200 transition-colors">
                    {img.title}
                  </h3>
                  <p className="text-xs text-gray-300 line-clamp-1">
                    {img.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Note on genuine hotel photos */}
        <div className="mt-8 text-center text-xs text-gray-400 flex items-center justify-center gap-2">
          <ImageIcon className="w-4 h-4 text-gold-400" />
          <span>Click on any photograph to view high-resolution details in full screen.</span>
        </div>
      </div>

      {/* Lightbox Modal */}
      <GalleryLightbox
        images={GALLERY_IMAGES}
        currentIndex={lightboxIndex}
        isOpen={isLightboxOpen}
        onClose={() => setIsLightboxOpen(false)}
        onNext={handleNext}
        onPrev={handlePrev}
      />
    </section>
  );
}
