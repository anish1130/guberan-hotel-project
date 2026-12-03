import React, { useState } from 'react';
import { Phone, Mail, Send, Calendar, Users, Clock, MessageSquare, CheckCircle, ShieldAlert } from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelData';

export default function Contact({ onEnquirySuccess }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    stayType: 'Daily Stay Room (₹1,000 / Day)',
    checkInDate: '',
    checkOutDate: '',
    guests: '1 Guest',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Please enter your name';
    }
    const cleanPhone = formData.phone.replace(/[\s-]/g, '');
    if (!cleanPhone) {
      newErrors.phone = 'Please enter your phone number';
    } else if (!/^\+?[0-9]{10,13}$/.test(cleanPhone)) {
      newErrors.phone = 'Please enter a valid 10-digit phone number';
    }
    if (!formData.checkInDate) {
      newErrors.checkInDate = 'Please select your check-in date';
    }
    if (formData.stayType.includes('Daily') && !formData.checkOutDate) {
      newErrors.checkOutDate = 'Please select your check-out date';
    }
    if (
      formData.checkInDate &&
      formData.checkOutDate &&
      formData.checkOutDate < formData.checkInDate
    ) {
      newErrors.checkOutDate = 'Check-out date cannot be earlier than check-in';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    // Mock network delay for realistic responsiveness
    setTimeout(() => {
      setIsSubmitting(false);
      onEnquirySuccess('Thank you! Your enquiry has been received.');
      setFormData({
        name: '',
        phone: '',
        stayType: 'Daily Stay Room (₹1,000 / Day)',
        checkInDate: '',
        checkOutDate: '',
        guests: '1 Guest',
        message: ''
      });
      setErrors({});
    }, 600);
  };

  return (
    <section id="contact" className="py-20 sm:py-28 bg-navy-950 relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gold-500/15 border border-gold-500/30 text-gold-300 text-xs font-semibold tracking-wider uppercase mb-3.5 shadow-sm">
            Reservations & Assistance
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            Plan Your Stay
          </h2>
          <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
            Send us your travel dates or call us directly. We will confirm room availability and assist you promptly.
          </p>
        </div>

        {/* Form & Info Card */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Contact Info & Call Guberan */}
          <div className="lg:col-span-4 bg-navy-900 text-white rounded-3xl p-6 sm:p-8 border border-gold-500/30 shadow-2xl space-y-6">
            <div>
              <span className="text-xs uppercase tracking-wider text-gold-400 font-semibold block mb-1">
                Direct Contact
              </span>
              <h3 className="font-serif text-2xl font-bold text-white mb-2">
                Guberan Hotel
              </h3>
              <p className="text-sm text-gray-300 leading-relaxed">
                Managed by Thennarasu. Call anytime for quick availability checks, early arrivals, or custom stay questions.
              </p>
            </div>

            <div className="space-y-4 pt-4 border-t border-white/10">
              <a
                href={`tel:${HOTEL_INFO.phone}`}
                className="w-full flex items-center justify-center gap-2.5 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-navy-950 font-bold py-3.5 px-4 rounded-xl text-sm shadow-md hover:shadow-gold-glow transition-all active:scale-98"
              >
                <Phone className="w-4 h-4" />
                <span>Call Guberan: {HOTEL_INFO.phoneDisplay}</span>
              </a>

              <a
                href={`https://wa.me/${HOTEL_INFO.whatsapp}?text=${encodeURIComponent(
                  'Hello Guberan Hotel, I would like to enquire about room availability in Tittakudi.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-3 px-4 rounded-xl text-sm transition-colors shadow-sm"
              >
                <span>WhatsApp Front Desk</span>
              </a>
            </div>

            <div className="bg-navy-950/90 rounded-2xl p-4 border border-white/10 text-xs text-gray-300 space-y-2">
              <div className="flex items-center justify-between pb-2 border-b border-white/10">
                <span className="text-gray-400">Refresh Room</span>
                <span className="font-bold text-gold-300">₹100 / 1 Hour</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Daily Stay</span>
                <span className="font-bold text-gold-300">₹1,000 / Day</span>
              </div>
            </div>

            <div className="text-xs text-gray-400">
              <p>📍 Tittakudi, Cuddalore District, Tamil Nadu, India</p>
              <p className="mt-1">👤 Owner: {HOTEL_INFO.owner}</p>
            </div>
          </div>

          {/* Right: Enquiry Form */}
          <div className="lg:col-span-8 bg-navy-900 rounded-3xl p-6 sm:p-8 md:p-10 border border-white/10 shadow-elevated text-white">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Name */}
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-bold uppercase tracking-wider text-gold-300/90 mb-1.5">
                    Your Name <span className="text-gold-400">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    placeholder="e.g. Ramesh Kumar"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border text-sm text-white placeholder-gray-400 transition-colors focus:outline-none focus:ring-1 ${
                      errors.name
                        ? 'border-red-500 focus:ring-red-500 bg-red-950/30'
                        : 'border-white/15 focus:border-gold-400 focus:ring-gold-400 bg-navy-950'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-red-400 flex items-center gap-1">
                      <ShieldAlert className="w-3.5 h-3.5" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                {/* Phone Number */}
                <div>
                  <label htmlFor="contact-phone" className="block text-xs font-bold uppercase tracking-wider text-gold-300/90 mb-1.5">
                    Phone Number <span className="text-gold-400">*</span>
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    name="phone"
                    placeholder="e.g. 7358366459"
                    value={formData.phone}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border text-sm text-white placeholder-gray-400 transition-colors focus:outline-none focus:ring-1 ${
                      errors.phone
                        ? 'border-red-500 focus:ring-red-500 bg-red-950/30'
                        : 'border-white/15 focus:border-gold-400 focus:ring-gold-400 bg-navy-950'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-red-400 flex items-center gap-1">
                      <ShieldAlert className="w-3.5 h-3.5" />
                      <span>{errors.phone}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Stay Type & Number of Guests */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-stay-type" className="block text-xs font-bold uppercase tracking-wider text-gold-300/90 mb-1.5">
                    Stay Type
                  </label>
                  <select
                    id="contact-stay-type"
                    name="stayType"
                    value={formData.stayType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-white/15 focus:border-gold-400 focus:ring-1 focus:ring-gold-400 focus:outline-none bg-navy-950 text-white text-sm cursor-pointer"
                  >
                    <option value="Daily Stay Room (₹1,000 / Day)" className="bg-navy-950 text-white">Daily Stay Room (₹1,000 / Day)</option>
                    <option value="Refresh Room (₹100 / 1 Hour)" className="bg-navy-950 text-white">Refresh Room (₹100 / 1 Hour)</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-guests" className="block text-xs font-bold uppercase tracking-wider text-gold-300/90 mb-1.5">
                    Number of Guests
                  </label>
                  <select
                    id="contact-guests"
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-white/15 focus:border-gold-400 focus:ring-1 focus:ring-gold-400 focus:outline-none bg-navy-950 text-white text-sm cursor-pointer"
                  >
                    <option value="1 Guest" className="bg-navy-950 text-white">1 Guest</option>
                    <option value="2 Guests" className="bg-navy-950 text-white">2 Guests</option>
                    <option value="3 Guests" className="bg-navy-950 text-white">3 Guests</option>
                    <option value="Family / 4+ Guests" className="bg-navy-950 text-white">Family / 4+ Guests</option>
                  </select>
                </div>
              </div>

              {/* Dates */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-checkin" className="block text-xs font-bold uppercase tracking-wider text-gold-300/90 mb-1.5">
                    Check-in Date <span className="text-gold-400">*</span>
                  </label>
                  <input
                    id="contact-checkin"
                    type="date"
                    name="checkInDate"
                    min={new Date().toISOString().split('T')[0]}
                    value={formData.checkInDate}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border text-sm text-white transition-colors focus:outline-none focus:ring-1 ${
                      errors.checkInDate
                        ? 'border-red-500 focus:ring-red-500 bg-red-950/30'
                        : 'border-white/15 focus:border-gold-400 focus:ring-gold-400 bg-navy-950'
                    }`}
                  />
                  {errors.checkInDate && (
                    <p className="mt-1 text-xs text-red-400 flex items-center gap-1">
                      <ShieldAlert className="w-3.5 h-3.5" />
                      <span>{errors.checkInDate}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-checkout" className="block text-xs font-bold uppercase tracking-wider text-gold-300/90 mb-1.5">
                    {formData.stayType.includes('Refresh') ? 'Estimated Duration' : 'Check-out Date'}
                    {!formData.stayType.includes('Refresh') && <span className="text-gold-400"> *</span>}
                  </label>
                  {formData.stayType.includes('Refresh') ? (
                    <input
                      id="contact-checkout"
                      type="text"
                      name="checkOutDate"
                      placeholder="e.g. 1 Hour / Quick Freshen-up"
                      value={formData.checkOutDate}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-white/15 focus:border-gold-400 focus:ring-1 focus:ring-gold-400 focus:outline-none bg-navy-950 text-white placeholder-gray-400 text-sm"
                    />
                  ) : (
                    <input
                      id="contact-checkout"
                      type="date"
                      name="checkOutDate"
                      min={formData.checkInDate || new Date().toISOString().split('T')[0]}
                      value={formData.checkOutDate}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-xl border text-sm text-white transition-colors focus:outline-none focus:ring-1 ${
                        errors.checkOutDate
                          ? 'border-red-500 focus:ring-red-500 bg-red-950/30'
                          : 'border-white/15 focus:border-gold-400 focus:ring-gold-400 bg-navy-950'
                      }`}
                    />
                  )}
                  {errors.checkOutDate && (
                    <p className="mt-1 text-xs text-red-400 flex items-center gap-1">
                      <ShieldAlert className="w-3.5 h-3.5" />
                      <span>{errors.checkOutDate}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="contact-message" className="block text-xs font-bold uppercase tracking-wider text-gold-300/90 mb-1.5">
                  Message / Special Request (Optional)
                </label>
                <textarea
                  id="contact-message"
                  rows="3"
                  name="message"
                  placeholder="Expected arrival time, extra bed request, or transit notes..."
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-white/15 focus:border-gold-400 focus:ring-1 focus:ring-gold-400 focus:outline-none bg-navy-950 text-white placeholder-gray-400 text-sm resize-none"
                />
              </div>

              {/* Submit Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-white/10">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-navy-950 font-bold py-3.5 px-8 rounded-xl text-sm shadow-md hover:shadow-gold-glow transition-all duration-200 disabled:opacity-50 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? 'Submitting Enquiry...' : 'Send Enquiry'}</span>
                </button>

                <a
                  href={`tel:${HOTEL_INFO.phone}`}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-gold-300 hover:text-gold-200 font-semibold text-sm py-2 px-3 transition-colors"
                >
                  <Phone className="w-4 h-4 text-gold-400" />
                  <span>Call Guberan ({HOTEL_INFO.phone})</span>
                </a>
              </div>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
