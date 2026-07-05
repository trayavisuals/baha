import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Clock, Users, Coffee, Check, Send } from 'lucide-react';
import { Booking } from '../types';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (booking: Booking) => void;
}

export default function ReservationModal({ isOpen, onClose, onSuccess }: ReservationModalProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: new Date().toISOString().split('T')[0],
    time: '12:00',
    guests: 2,
    seatingArea: 'indoor' as 'indoor' | 'outdoor' | 'counter',
    specialRequests: ''
  });

  const [createdBooking, setCreatedBooking] = useState<Booking | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert('Please fill out your name and phone number.');
      return;
    }

    const booking: Booking = {
      id: 'BAHA-' + Math.floor(1000 + Math.random() * 9000),
      name: formData.name,
      phone: formData.phone,
      date: formData.date,
      time: formData.time,
      guests: formData.guests,
      seatingArea: formData.seatingArea,
      specialRequests: formData.specialRequests,
      status: 'confirmed',
      createdAt: new Date().toLocaleString()
    };

    // Store in localStorage
    const existing = JSON.parse(localStorage.getItem('cafe_baha_bookings') || '[]');
    localStorage.setItem('cafe_baha_bookings', JSON.stringify([booking, ...existing]));

    setCreatedBooking(booking);
    setStep(2);
    onSuccess(booking);
  };

  const getWhatsAppLink = (booking: Booking) => {
    const text = `Hi Cafe Baha! I would like to book a table:
• Name: ${booking.name}
• Date: ${booking.date}
• Time: ${booking.time}
• Guests: ${booking.guests}
• Seating: ${booking.seatingArea.toUpperCase()}
${booking.specialRequests ? `• Special request: ${booking.specialRequests}` : ''}
• Code: ${booking.id}
Is this seat available?`;
    
    return `https://wa.me/918277000000?text=${encodeURIComponent(text)}`; // Place placeholder number
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="relative w-full max-w-lg overflow-hidden rounded-2xl bg-warm-beige border border-[#e8e2d5] shadow-2xl z-10 text-cozy-charcoal"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#e8e2d5] p-5 bg-warm-cream">
              <div>
                <h3 className="font-serif text-2xl font-semibold text-cozy-charcoal flex items-center gap-2">
                  <Coffee className="w-5 h-5 text-cozy-terracotta" />
                  {step === 1 ? 'Reserve a Table' : 'Table Reserved!'}
                </h3>
                <p className="text-xs text-cozy-stone mt-1">
                  {step === 1 ? 'Experience cozy, warm dining at Cafe Baha' : 'We are excited to host you!'}
                </p>
              </div>
              <button
                id="close-reservation-modal"
                onClick={onClose}
                className="rounded-full p-2 text-cozy-stone hover:bg-[#eae4d8] hover:text-cozy-charcoal transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content Area */}
            <div className="p-6 max-h-[75vh] overflow-y-auto">
              {step === 1 ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Name */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-cozy-stone mb-1">
                      Your Name *
                    </label>
                    <input
                      id="reservation-name"
                      type="text"
                      required
                      placeholder="e.g. Niveditha Nair"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full rounded-lg border border-[#d4cfc5] bg-[#faf8f4] px-4 py-2.5 text-sm focus:border-cozy-terracotta focus:outline-none focus:ring-1 focus:ring-cozy-terracotta transition-all"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-cozy-stone mb-1">
                      Phone Number *
                    </label>
                    <input
                      id="reservation-phone"
                      type="tel"
                      required
                      placeholder="e.g. +91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full rounded-lg border border-[#d4cfc5] bg-[#faf8f4] px-4 py-2.5 text-sm focus:border-cozy-terracotta focus:outline-none focus:ring-1 focus:ring-cozy-terracotta transition-all"
                    />
                  </div>

                  {/* Date & Time */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-cozy-stone mb-1 flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-cozy-terracotta" />
                        Date
                      </label>
                      <input
                        id="reservation-date"
                        type="date"
                        required
                        min={new Date().toISOString().split('T')[0]}
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        className="w-full rounded-lg border border-[#d4cfc5] bg-[#faf8f4] px-3 py-2 text-sm focus:border-cozy-terracotta focus:outline-none focus:ring-1 focus:ring-cozy-terracotta transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-cozy-stone mb-1 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-cozy-terracotta" />
                        Time
                      </label>
                      <select
                        id="reservation-time"
                        value={formData.time}
                        onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                        className="w-full rounded-lg border border-[#d4cfc5] bg-[#faf8f4] px-3 py-2.5 text-sm focus:border-cozy-terracotta focus:outline-none focus:ring-1 focus:ring-cozy-terracotta transition-all"
                      >
                        <option value="07:30">07:30 AM (Breakfast)</option>
                        <option value="09:00">09:00 AM (Breakfast)</option>
                        <option value="11:00">11:00 AM (Brunch)</option>
                        <option value="12:30">12:30 PM (Lunch)</option>
                        <option value="14:00">02:00 PM (Lunch)</option>
                        <option value="16:00">04:00 PM (High Tea)</option>
                        <option value="18:00">06:00 PM (High Tea)</option>
                        <option value="19:30">07:30 PM (Dinner)</option>
                        <option value="21:00">09:00 PM (Dinner)</option>
                      </select>
                    </div>
                  </div>

                  {/* Number of Guests & Seating Preference */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-cozy-stone mb-1 flex items-center gap-1">
                        <Users className="w-3.5 h-3.5 text-cozy-terracotta" />
                        Guests
                      </label>
                      <input
                        id="reservation-guests"
                        type="number"
                        min="1"
                        max="12"
                        value={formData.guests}
                        onChange={(e) => setFormData({ ...formData, guests: parseInt(e.target.value) || 2 })}
                        className="w-full rounded-lg border border-[#d4cfc5] bg-[#faf8f4] px-3 py-2 text-sm focus:border-cozy-terracotta focus:outline-none focus:ring-1 focus:ring-cozy-terracotta transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-cozy-stone mb-1">
                        Seating Area
                      </label>
                      <select
                        id="reservation-seating"
                        value={formData.seatingArea}
                        onChange={(e) => setFormData({ ...formData, seatingArea: e.target.value as any })}
                        className="w-full rounded-lg border border-[#d4cfc5] bg-[#faf8f4] px-3 py-2.5 text-sm focus:border-cozy-terracotta focus:outline-none focus:ring-1 focus:ring-cozy-terracotta transition-all"
                      >
                        <option value="indoor">Cozy Indoor</option>
                        <option value="outdoor">Outdoor Garden (Pet-Friendly)</option>
                        <option value="counter">Open Kitchen Bar</option>
                      </select>
                    </div>
                  </div>

                  {/* Special Requests */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-cozy-stone mb-1">
                      Special Requests (Optional)
                    </label>
                    <textarea
                      id="reservation-requests"
                      rows={2}
                      placeholder="e.g. bringing a pet dog, celebrating an anniversary, quiet corner table, etc."
                      value={formData.specialRequests}
                      onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                      className="w-full rounded-lg border border-[#d4cfc5] bg-[#faf8f4] px-4 py-2 text-sm focus:border-cozy-terracotta focus:outline-none focus:ring-1 focus:ring-cozy-terracotta transition-all resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      id="submit-reservation-btn"
                      type="submit"
                      className="w-full rounded-xl bg-cozy-green hover:bg-cozy-green/90 text-white font-medium py-3 text-sm transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>Confirm Reservation</span>
                    </button>
                  </div>
                </form>
              ) : (
                createdBooking && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="space-y-6 text-center"
                  >
                    {/* Success Icon Animation */}
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                      <Check className="h-7 w-7 stroke-[3]" />
                    </div>

                    <div className="space-y-2">
                      <h4 className="text-xl font-serif font-bold text-cozy-charcoal">Booking Confirmed!</h4>
                      <p className="text-sm text-cozy-stone max-w-sm mx-auto">
                        Your table at Cafe Baha is reserved. Please save your ticket details below or send them over WhatsApp.
                      </p>
                    </div>

                    {/* Ticket */}
                    <div className="relative rounded-2xl bg-warm-cream border border-[#e1dacb] p-5 shadow-sm text-left overflow-hidden">
                      <div className="absolute right-3 top-3 bg-cozy-terracotta/10 text-cozy-terracotta px-2 py-1 rounded text-[10px] font-mono font-bold tracking-wider uppercase">
                        {createdBooking.id}
                      </div>

                      <div className="border-b border-dashed border-[#e1dacb] pb-4 mb-4">
                        <span className="text-[10px] font-mono tracking-widest uppercase text-cozy-stone">RESERVATION FOR</span>
                        <h5 className="font-serif font-bold text-lg text-cozy-charcoal mt-1">{createdBooking.name}</h5>
                      </div>

                      <div className="grid grid-cols-2 gap-y-4 text-sm">
                        <div>
                          <span className="block text-[10px] font-mono text-cozy-stone uppercase tracking-wider">Date</span>
                          <span className="font-medium text-cozy-charcoal">{createdBooking.date}</span>
                        </div>
                        <div>
                          <span className="block text-[10px] font-mono text-cozy-stone uppercase tracking-wider">Time</span>
                          <span className="font-medium text-cozy-charcoal">{createdBooking.time}</span>
                        </div>
                        <div>
                          <span className="block text-[10px] font-mono text-cozy-stone uppercase tracking-wider">Guests</span>
                          <span className="font-medium text-cozy-charcoal">{createdBooking.guests} People</span>
                        </div>
                        <div>
                          <span className="block text-[10px] font-mono text-cozy-stone uppercase tracking-wider">Seating</span>
                          <span className="font-medium text-cozy-charcoal capitalize">{createdBooking.seatingArea}</span>
                        </div>
                      </div>

                      {createdBooking.specialRequests && (
                        <div className="mt-4 pt-4 border-t border-[#e1dacb] text-xs text-cozy-stone">
                          <span className="font-semibold text-cozy-charcoal block mb-0.5">Special request:</span>
                          "{createdBooking.specialRequests}"
                        </div>
                      )}
                    </div>

                    {/* WhatsApp Forward Action */}
                    <div className="flex flex-col gap-2 pt-2">
                      <a
                        id="whatsapp-share-ticket"
                        href={getWhatsAppLink(createdBooking)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full rounded-xl bg-[#25D366] hover:bg-[#20ba5a] text-white font-medium py-3 text-sm transition-all duration-300 shadow-sm hover:shadow-md flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Send className="w-4 h-4" />
                        <span>Send Booking to WhatsApp</span>
                      </a>
                      <button
                        id="close-success-booking"
                        onClick={onClose}
                        className="text-xs text-cozy-stone hover:text-cozy-charcoal transition-colors py-2"
                      >
                        Done, back to home
                      </button>
                    </div>
                  </motion.div>
                )
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
