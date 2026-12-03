import React, { useState, useEffect } from 'react';
import { X, Calendar, Clock, Users, Phone, ShieldCheck, CheckCircle2, ShieldAlert } from 'lucide-react';
import { HOTEL_INFO, ROOMS_DATA } from '../data/hotelData';

export default function BookingModal({ isOpen, initialData = null, onClose, onSubmitSuccess }) {
  const [formData, setFormData] = useState({
    roomType: 'daily-stay',
    name: '',
    phone: '',
    checkInDate: new Date().toISOString().split('T')[0],
    checkOutDate: (() => {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      return tomorrow.toISOString().split('T')[0];
    })(),
    duration: '1 Hour (₹100)',
    guests: '1 Guest',
    notes: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Sync initialData when modal opens
  useEffect(() => {
    if (initialData) {
      setFormData((prev) => ({
        ...prev,
        roomType: initialData.stayType || initialData.id || prev.roomType,
        checkInDate: initialData.checkInDate || prev.checkInDate,
        checkOutDate: initialData.checkOutDate || prev.checkOutDate,
        duration: initialData.duration || prev.duration,
        guests: initialData.guests || prev.guests
      }));
    }
  }, [initialData, isOpen]);

  // Lock body scroll and handle Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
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
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Please provide your name';
    }
    const cleanPhone = formData.phone.replace(/[\s-]/g, '');
    if (!cleanPhone) {
      newErrors.phone = 'Please provide your phone number';
    } else if (!/^\+?[0-9]{10,13}$/.test(cleanPhone)) {
      newErrors.phone = 'Please enter a valid 10-digit number';
    }
    if (!formData.checkInDate) {
      newErrors.checkInDate = 'Please choose a check-in date';
    }
    if (formData.roomType === 'daily-stay' && !formData.checkOutDate) {
      newErrors.checkOutDate = 'Please choose a check-out date';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      onSubmitSuccess('Thank you! Your enquiry has been received.');
      onClose();
    }, 600);
  };

  const selectedRoomObj = ROOMS_DATA.find((r) => r.id === formData.roomType) || ROOMS_DATA[1];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-fade-in">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-navy-950/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Card */}
      <div className="relative bg-navy-900 rounded-3xl max-w-xl w-full shadow-2xl border border-gold-500/30 overflow-hidden z-10 my-auto text-white">
        
        {/* Header with Luxury Brand Accent */}
        <div className="bg-navy-950 text-white p-6 sm:p-7 border-b border-gold-500/30 relative">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[11px] uppercase tracking-wider text-gold-400 font-semibold block mb-0.5">
                GUBERAN HOTEL • TITTAKUDI
              </span>
              <h3 className="font-serif text-2xl font-bold text-white">
                Reserve or Enquire Stay
              </h3>
            </div>

            <button
              onClick={onClose}
              aria-label="Close modal"
              className="p-2 text-gray-400 hover:text-white rounded-xl hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Pricing Highlight Pill */}
          <div className="mt-4 inline-flex items-center gap-2 bg-navy-900 px-3.5 py-1.5 rounded-xl border border-gold-500/40 text-xs text-gold-300">
            <span className="font-semibold text-white">{selectedRoomObj.name}:</span>
            <span className="font-bold text-gold-400">{selectedRoomObj.priceDisplay}</span>
            <span>{selectedRoomObj.rateSuffix}</span>
          </div>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} noValidate className="p-6 sm:p-7 space-y-4">
          
          {/* Room Type Selector */}
          <div>
            <label htmlFor="modal-room-type" className="block text-xs font-bold uppercase tracking-wider text-gold-300/90 mb-1.5">
              Select Option
            </label>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setFormData({ ...formData, roomType: 'daily-stay' })}
                className={`p-3 rounded-xl border text-left text-xs transition-all ${
                  formData.roomType === 'daily-stay'
                    ? 'border-gold-500 bg-gold-500/15 text-white ring-1 ring-gold-500 font-semibold'
                    : 'border-white/15 bg-navy-950 hover:border-white/30 text-gray-300'
                }`}
              >
                <span className="block font-bold">Daily Stay</span>
                <span className="text-gold-400 font-semibold">₹1,000 / Day</span>
              </button>

              <button
                type="button"
                onClick={() => setFormData({ ...formData, roomType: 'refresh-room' })}
                className={`p-3 rounded-xl border text-left text-xs transition-all ${
                  formData.roomType === 'refresh-room'
                    ? 'border-gold-500 bg-gold-500/15 text-white ring-1 ring-gold-500 font-semibold'
                    : 'border-white/15 bg-navy-950 hover:border-white/30 text-gray-300'
                }`}
              >
                <span className="block font-bold">Refresh Room</span>
                <span className="text-gold-400 font-semibold">₹100 / 1 Hour</span>
              </button>
            </div>
          </div>

          {/* Dates & Duration */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="modal-checkin" className="block text-xs font-bold uppercase tracking-wider text-gold-300/90 mb-1 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-gold-400" />
                Check-in Date *
              </label>
              <input
                id="modal-checkin"
                type="date"
                min={new Date().toISOString().split('T')[0]}
                value={formData.checkInDate}
                onChange={(e) => setFormData({ ...formData, checkInDate: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-white/15 text-sm text-white focus:outline-none focus:border-gold-400 focus:ring-1 focus:ring-gold-400 bg-navy-950"
              />
              {errors.checkInDate && (
                <p className="mt-1 text-xs text-red-400">{errors.checkInDate}</p>
              )}
            </div>

            <div>
              {formData.roomType === 'daily-stay' ? (
                <>
                  <label htmlFor="modal-checkout" className="block text-xs font-bold uppercase tracking-wider text-gold-300/90 mb-1 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-gold-400" />
                    Check-out Date *
                  </label>
                  <input
                    id="modal-checkout"
                    type="date"
                    min={formData.checkInDate}
                    value={formData.checkOutDate}
                    onChange={(e) => setFormData({ ...formData, checkOutDate: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-white/15 text-sm text-white focus:outline-none focus:border-gold-400 focus:ring-1 focus:ring-gold-400 bg-navy-950"
                  />
                  {errors.checkOutDate && (
                    <p className="mt-1 text-xs text-red-400">{errors.checkOutDate}</p>
                  )}
                </>
              ) : (
                <>
                  <label htmlFor="modal-duration" className="block text-xs font-bold uppercase tracking-wider text-gold-300/90 mb-1 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-gold-400" />
                    Hourly Duration
                  </label>
                  <select
                    id="modal-duration"
                    value={formData.duration}
                    onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-white/15 text-sm text-white focus:outline-none focus:border-gold-400 focus:ring-1 focus:ring-gold-400 bg-navy-950 cursor-pointer"
                  >
                    <option value="1 Hour (₹100)" className="bg-navy-950 text-white">1 Hour — ₹100</option>
                    <option value="2 Hours (₹200)" className="bg-navy-950 text-white">2 Hours — ₹200</option>
                    <option value="3 Hours (₹300)" className="bg-navy-950 text-white">3 Hours — ₹300</option>
                    <option value="Flexible / Transit" className="bg-navy-950 text-white">Flexible / Transit</option>
                  </select>
                </>
              )}
            </div>
          </div>

          {/* Guest selector */}
          <div>
            <label htmlFor="modal-guests" className="block text-xs font-bold uppercase tracking-wider text-gold-300/90 mb-1 flex items-center gap-1">
              <Users className="w-3.5 h-3.5 text-gold-400" />
              Number of Guests
            </label>
            <select
              id="modal-guests"
              value={formData.guests}
              onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-white/15 text-sm text-white focus:outline-none focus:border-gold-400 focus:ring-1 focus:ring-gold-400 bg-navy-950 cursor-pointer"
            >
              <option value="1 Guest" className="bg-navy-950 text-white">1 Guest</option>
              <option value="2 Guests" className="bg-navy-950 text-white">2 Guests</option>
              <option value="3 Guests" className="bg-navy-950 text-white">3 Guests</option>
              <option value="Family (4+ Guests)" className="bg-navy-950 text-white">Family (4+ Guests)</option>
            </select>
          </div>

          {/* Contact Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div>
              <label htmlFor="modal-name" className="block text-xs font-bold uppercase tracking-wider text-gold-300/90 mb-1">
                Your Full Name *
              </label>
              <input
                id="modal-name"
                type="text"
                placeholder="Ramesh Kumar"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-white/15 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-gold-400 focus:ring-1 focus:ring-gold-400 bg-navy-950"
              />
              {errors.name && (
                <p className="mt-1 text-xs text-red-400">{errors.name}</p>
              )}
            </div>

            <div>
              <label htmlFor="modal-phone" className="block text-xs font-bold uppercase tracking-wider text-gold-300/90 mb-1">
                Phone Number *
              </label>
              <input
                id="modal-phone"
                type="tel"
                placeholder="7358366459"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-white/15 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-gold-400 focus:ring-1 focus:ring-gold-400 bg-navy-950"
              />
              {errors.phone && (
                <p className="mt-1 text-xs text-red-400">{errors.phone}</p>
              )}
            </div>
          </div>

          {/* Special Requests */}
          <div>
            <label htmlFor="modal-notes" className="block text-xs font-bold uppercase tracking-wider text-gold-300/90 mb-1">
              Arrival Time / Notes (Optional)
            </label>
            <input
              id="modal-notes"
              type="text"
              placeholder="e.g. Arriving around 4:00 PM, travelling with car"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-white/15 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-gold-400 focus:ring-1 focus:ring-gold-400 bg-navy-950"
            />
          </div>

          {/* Action Buttons */}
          <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
            <a
              href={`tel:${HOTEL_INFO.phone}`}
              className="inline-flex items-center gap-2 text-xs font-bold text-gold-300 hover:text-gold-200 py-2"
            >
              <Phone className="w-3.5 h-3.5 text-gold-400" />
              <span>Direct: {HOTEL_INFO.phoneDisplay}</span>
            </a>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl text-xs font-semibold text-gray-300 hover:bg-white/10 transition-colors"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 sm:flex-none bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-navy-950 font-bold px-6 py-2.5 rounded-xl text-sm shadow-md hover:shadow-gold-glow transition-all disabled:opacity-50"
              >
                {isSubmitting ? 'Confirming...' : 'Submit Booking Enquiry'}
              </button>
            </div>
          </div>

        </form>
      </div>
    </div>
  );
}
