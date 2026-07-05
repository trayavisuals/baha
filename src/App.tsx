import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import MenuSection from './components/MenuSection';
import Ambiance from './components/Ambiance';
import Footer from './components/Footer';
import ReservationModal from './components/ReservationModal';

export default function App() {
  const [isReservationOpen, setIsReservationOpen] = useState(false);
  const [bookingCount, setBookingCount] = useState(0);

  // Load bookings count on mount
  useEffect(() => {
    const bookings = JSON.parse(localStorage.getItem('cafe_baha_bookings') || '[]');
    setBookingCount(bookings.length);
  }, []);

  const handleBookingSuccess = () => {
    const bookings = JSON.parse(localStorage.getItem('cafe_baha_bookings') || '[]');
    setBookingCount(bookings.length);
  };

  return (
    <div className="relative min-h-screen bg-warm-beige selection:bg-cozy-terracotta/20 selection:text-cozy-charcoal">
      {/* Navigation Header */}
      <Header
        onOpenReservation={() => setIsReservationOpen(true)}
        bookingCount={bookingCount}
      />

      {/* Main Content Sections */}
      <main>
        {/* Hero Section */}
        <Hero onOpenReservation={() => setIsReservationOpen(true)} />

        {/* About Story Section */}
        <About />

        {/* Interactive Menu Highlights */}
        <MenuSection onOpenReservation={() => setIsReservationOpen(true)} />

        {/* Interactive Ambiance Section */}
        <Ambiance />
      </main>

      {/* Footer Contact Details */}
      <Footer onOpenReservation={() => setIsReservationOpen(true)} />

      {/* Table Reservation Flow Bottom-sheet/Modal */}
      <ReservationModal
        isOpen={isReservationOpen}
        onClose={() => setIsReservationOpen(false)}
        onSuccess={handleBookingSuccess}
      />
    </div>
  );
}
