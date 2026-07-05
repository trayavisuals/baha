import React, { useState, useEffect } from 'react';
import { Coffee, MapPin, Calendar, Clock, Menu, X, BookOpen } from 'lucide-react';
import { Booking } from '../types';

interface HeaderProps {
  onOpenReservation: () => void;
  bookingCount: number;
}

export default function Header({ onOpenReservation, bookingCount }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-warm-beige/90 backdrop-blur-md border-b border-[#e8e2d5] py-4 shadow-sm'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-2 group cursor-pointer"
        >
          <div className="h-10 w-10 rounded-full bg-cozy-terracotta flex items-center justify-center text-white shadow-sm transition-transform duration-300 group-hover:rotate-12">
            <Coffee className="w-5 h-5 stroke-[2.5]" />
          </div>
          <div className="text-left">
            <span className="block font-serif font-black text-lg tracking-tight text-cozy-charcoal">
              Cafe Baha
            </span>
            <span className="block text-[10px] font-mono tracking-widest text-cozy-stone uppercase">
              Bengaluru
            </span>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {[
            { label: 'Our Story', target: 'about-section' },
            { label: 'Favourites', target: 'menu-section' },
            { label: 'The Vibe', target: 'ambiance-section' },
            { label: 'Find Us', target: 'contact-section' },
          ].map((link) => (
            <button
              key={link.label}
              id={`nav-link-${link.label.toLowerCase().replace(' ', '-')}`}
              onClick={() => scrollToSection(link.target)}
              className="text-xs font-semibold uppercase tracking-wider text-cozy-stone hover:text-cozy-terracotta transition-colors duration-300 cursor-pointer"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Action Button */}
        <div className="hidden md:flex items-center gap-4">
          {bookingCount > 0 && (
            <div className="flex items-center gap-1.5 px-3 py-1 bg-cozy-green/10 text-cozy-green text-[10px] font-bold uppercase tracking-wider rounded-full">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>1 Reservation Confirmed</span>
            </div>
          )}
          <button
            id="header-reserve-btn"
            onClick={onOpenReservation}
            className="rounded-xl bg-cozy-green hover:bg-cozy-green/90 text-white px-5 py-2.5 text-xs font-semibold tracking-wider transition-all duration-300 shadow-sm hover:shadow-md cursor-pointer"
          >
            Reserve a Table
          </button>
        </div>

        {/* Mobile Menu Icon */}
        <div className="flex items-center gap-3 md:hidden">
          {bookingCount > 0 && (
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
          )}
          <button
            id="mobile-menu-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="rounded-lg p-2 text-cozy-charcoal hover:bg-[#eae4d8] transition-colors"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-[73px] bg-warm-beige border-b border-[#e8e2d5] py-6 px-6 shadow-xl space-y-6 animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col gap-4">
            {[
              { label: 'Our Story', target: 'about-section' },
              { label: 'Favourites', target: 'menu-section' },
              { label: 'The Vibe', target: 'ambiance-section' },
              { label: 'Find Us', target: 'contact-section' },
            ].map((link) => (
              <button
                key={link.label}
                onClick={() => scrollToSection(link.target)}
                className="text-left py-2 border-b border-[#f0ebdf] text-sm font-semibold uppercase tracking-wider text-cozy-stone hover:text-cozy-charcoal transition-colors"
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="pt-2 flex flex-col gap-3">
            {bookingCount > 0 && (
              <div className="text-center py-2 bg-cozy-green/5 text-cozy-green text-[10px] font-bold uppercase tracking-wider rounded-lg border border-cozy-green/10">
                1 Confirmed Reservation Saved
              </div>
            )}
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenReservation();
              }}
              className="w-full text-center rounded-xl bg-cozy-green hover:bg-cozy-green/90 text-white py-3 text-xs font-semibold tracking-wider transition-all duration-300 shadow-sm"
            >
              Reserve a Table
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
