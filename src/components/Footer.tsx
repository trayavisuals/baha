import React, { useState } from 'react';
import { MapPin, Clock, Phone, Send, Copy, Check, MessageSquare, Heart, Coffee } from 'lucide-react';

interface FooterProps {
  onOpenReservation: () => void;
}

export default function Footer({ onOpenReservation }: FooterProps) {
  const [copied, setCopied] = useState(false);

  const address = 'House of Hiranandani, Unit 7, Ground Floor, Akshayanagar, Bengaluru 560114';

  const copyAddress = () => {
    navigator.clipboard.writeText(address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getWhatsAppBookingLink = () => {
    const text = 'Hi Cafe Baha! I would like to book a table at your cafe. Could you please let me know availability?';
    return `https://wa.me/918277000000?text=${encodeURIComponent(text)}`;
  };

  return (
    <footer id="contact-section" className="bg-[#1f1d1b] text-[#eae5df] pt-20 pb-12 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start border-b border-stone-800 pb-16">
          
          {/* Column 1: Info & Pitch */}
          <div className="lg:col-span-4 space-y-6 text-left">
            <div className="flex items-center gap-2">
              <div className="h-9 w-9 rounded-full bg-cozy-terracotta flex items-center justify-center text-white">
                <Coffee className="w-5 h-5" />
              </div>
              <span className="font-serif font-black text-xl tracking-tight text-white">Cafe Baha</span>
            </div>
            
            <p className="text-xs text-stone-400 leading-relaxed">
              Tucked inside the serene House of Hiranandani in Akshayanagar, Cafe Baha is your cozy neighborhood sanctuary. Built for slow mornings, comforting favorites, and good times.
            </p>

            <div className="pt-4 flex flex-col gap-3">
              <button
                id="footer-reserve-cta"
                onClick={onOpenReservation}
                className="w-full sm:w-auto text-center rounded-xl bg-cozy-terracotta hover:bg-cozy-terracotta/90 text-white font-semibold py-3 px-6 text-xs transition-all duration-300 shadow-sm cursor-pointer"
              >
                Reserve a Table
              </button>
              <a
                id="footer-whatsapp-cta"
                href={getWhatsAppBookingLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto text-center rounded-xl bg-[#25D366] hover:bg-[#20ba5a] text-white font-semibold py-3 px-6 text-xs transition-all duration-300 shadow-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Book a Table on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Column 2: Hours & Quick Contact */}
          <div className="lg:col-span-4 space-y-6 text-left">
            <h3 className="font-serif text-lg font-bold text-white tracking-tight">
              Hours & Info
            </h3>

            <div className="space-y-4 text-xs text-stone-300">
              {/* Working Hours */}
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-cozy-terracotta shrink-0 mt-0.5" />
                <div>
                  <span className="block font-bold text-white uppercase tracking-wider text-[10px]">Opening Hours</span>
                  <p className="mt-1">Open daily: 7:00 AM – 10:00 PM</p>
                  <p className="text-[10px] text-stone-500 mt-0.5">Breakfast, lunch, high tea & dinner served.</p>
                </div>
              </div>

              {/* Direct Call */}
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-cozy-terracotta shrink-0 mt-0.5" />
                <div>
                  <span className="block font-bold text-white uppercase tracking-wider text-[10px]">Get in Touch</span>
                  <p className="mt-1">+91 82770 00000</p>
                  <p className="text-[10px] text-stone-500 mt-0.5">Contact us for large group bookings or events.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Column 3: Location Card & Address */}
          <div className="lg:col-span-4 space-y-6 text-left">
            <h3 className="font-serif text-lg font-bold text-white tracking-tight">
              Find Us
            </h3>

            <div className="space-y-4 text-xs text-stone-300">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-cozy-terracotta shrink-0 mt-0.5" />
                <div className="space-y-2">
                  <span className="block font-bold text-white uppercase tracking-wider text-[10px]">Location Address</span>
                  <p className="leading-relaxed">
                    House of Hiranandani, Unit 7, Ground Floor, Akshayanagar, Bengaluru 560114
                  </p>
                  
                  {/* Action row */}
                  <div className="flex gap-2.5 pt-1">
                    <button
                      id="copy-address-btn"
                      onClick={copyAddress}
                      className="flex items-center gap-1 text-[10px] uppercase font-bold text-cozy-terracotta hover:text-white transition-colors cursor-pointer"
                    >
                      {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                      <span>{copied ? 'Copied' : 'Copy Address'}</span>
                    </button>
                    <span className="text-stone-700">|</span>
                    <a
                      id="get-directions-btn"
                      href="https://maps.google.com/?q=House+of+Hiranandani+Akshayanagar+Bengaluru"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-[10px] uppercase font-bold text-cozy-terracotta hover:text-white transition-colors"
                    >
                      <Send className="w-3 h-3" />
                      <span>Get Directions</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Mini Styled Graphic Vector Map Illustration */}
              <div className="relative rounded-xl overflow-hidden border border-stone-800 bg-stone-900 h-24 flex items-center justify-center p-3 text-center">
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>
                <div className="relative z-10 space-y-1">
                  <div className="inline-flex h-2.5 w-2.5 rounded-full bg-cozy-terracotta animate-ping absolute -top-1 -right-1" />
                  <div className="inline-flex h-2.5 w-2.5 rounded-full bg-cozy-terracotta absolute -top-1 -right-1" />
                  <p className="font-serif font-bold text-[10px] text-white">Akshayanagar, Bengaluru</p>
                  <p className="text-[9px] text-stone-500">Tucked inside the serene House of Hiranandani</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Footer Base bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-stone-500">
          <p>© {new Date().getFullYear()} Cafe Baha. All Rights Reserved.</p>
          <p className="flex items-center gap-1">
            <span>Made with</span>
            <Heart className="w-3 h-3 text-cozy-terracotta fill-cozy-terracotta" />
            <span>for Bengaluru's cozy neighborhood.</span>
          </p>
        </div>

      </div>
    </footer>
  );
}
