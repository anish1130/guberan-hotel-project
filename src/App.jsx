import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Rooms from './components/Rooms';
import Facilities from './components/Facilities';
import WhyChooseUs from './components/WhyChooseUs';
import About from './components/About';
import Gallery from './components/Gallery';
import Reviews from './components/Reviews';
import Location from './components/Location';
import Contact from './components/Contact';
import Faq from './components/Faq';
import Footer from './components/Footer';
import QuickBookingBar from './components/QuickBookingBar';
import BookingModal from './components/BookingModal';
import Toast from './components/Toast';

export default function App() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [modalInitialData, setModalInitialData] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  // Open booking modal with default or customized params
  const handleOpenBooking = (initialData = null) => {
    setModalInitialData(initialData);
    setIsBookingModalOpen(true);
  };

  // Triggered when user selects a specific room card (Refresh Room vs Daily Stay)
  const handleSelectRoom = (room) => {
    handleOpenBooking({
      stayType: room.id,
      duration: room.id === 'refresh-room' ? '1 Hour (₹100)' : 'Daily Stay'
    });
  };

  // Triggered from floating booking card in hero
  const handleCheckAvailability = (cardData) => {
    handleOpenBooking(cardData);
  };

  // Show Toast notification
  const handleShowToast = (msg) => {
    setToastMessage(msg);
  };

  return (
    <div className="min-h-screen flex flex-col bg-navy-950 text-gray-100 font-sans selection:bg-gold-500 selection:text-navy-950">
      {/* Sticky Responsive Navbar */}
      <Navbar onOpenBooking={() => handleOpenBooking()} />

      {/* Main Content Sections */}
      <main className="flex-grow">
        {/* Full-screen Hero Section with Floating Booking Card */}
        <Hero
          onOpenBooking={() => handleOpenBooking()}
          onCheckAvailability={handleCheckAvailability}
        />

        {/* Room Section (Refresh Room ₹100/hr & Daily Stay ₹1,000/day) */}
        <Rooms onSelectRoom={handleSelectRoom} />

        {/* Facilities Section (Quality presentation, verified amenities only) */}
        <Facilities />

        {/* Why Choose Guberan (4 Feature Cards) */}
        <WhyChooseUs onOpenBooking={() => handleOpenBooking()} />

        {/* About Guberan (Owner Thennarasu, Authentic Stay Ethos) */}
        <About onOpenBooking={() => handleOpenBooking()} />

        {/* Gallery with Fullscreen Lightbox */}
        <Gallery />

        {/* Guest Reviews (Testimonial Carousel) */}
        <Reviews />

        {/* Location & Directions (Tittakudi, Cuddalore District) */}
        <Location />

        {/* Contact & Enquiry Form */}
        <Contact onEnquirySuccess={handleShowToast} />

        {/* Helpful FAQs */}
        <Faq />
      </main>

      {/* Footer */}
      <Footer onOpenBooking={() => handleOpenBooking()} />

      {/* Mobile Sticky Bottom Bar & Desktop Quick Floating Pill */}
      <QuickBookingBar onOpenBooking={() => handleOpenBooking()} />

      {/* Interactive Reservation / Enquiry Modal */}
      <BookingModal
        isOpen={isBookingModalOpen}
        initialData={modalInitialData}
        onClose={() => setIsBookingModalOpen(false)}
        onSubmitSuccess={handleShowToast}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <Toast
          message={toastMessage}
          onClose={() => setToastMessage(null)}
        />
      )}
    </div>
  );
}
