import React from 'react';
import { Quote, Heart, Coffee, ShieldCheck, Home } from 'lucide-react';
import { CAFE_REVIEWS } from '../data';

export default function About() {
  return (
    <section id="about-section" className="py-24 bg-warm-beige border-t border-[#e8e2d5]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Block: Image Collage / Visual details */}
          <div className="lg:col-span-5 order-2 lg:order-1 relative">
            <div className="relative mx-auto max-w-sm">
              <div className="absolute -inset-4 bg-warm-cream border border-[#e1dacb] rounded-3xl rotate-3 scale-95 pointer-events-none" />
              
              <div className="relative rounded-2xl overflow-hidden border border-[#d4cfc5] shadow-lg -rotate-2">
                <img
                  src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80"
                  alt="Cafe Baha Cozy Corner"
                  referrerPolicy="no-referrer"
                  className="w-full h-[450px] object-cover"
                />
              </div>

              {/* Editorial Highlight Quote Card */}
              <div className="absolute -bottom-8 -right-8 bg-cozy-terracotta text-white rounded-2xl p-5 shadow-xl max-w-[220px] rotate-[3deg] hidden sm:block">
                <Quote className="w-6 h-6 text-white/55 mb-2 rotate-180" />
                <p className="text-xs font-serif italic leading-relaxed">
                  "No pretense, no rush — just beautiful food and a calm space."
                </p>
                <div className="mt-3 border-t border-white/20 pt-2 text-[9px] font-mono tracking-wider uppercase text-white/80">
                  OUR MOTTO
                </div>
              </div>
            </div>
          </div>

          {/* Right Block: Narrative Content */}
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
            
            <span className="text-xs font-semibold uppercase tracking-widest text-cozy-terracotta bg-cozy-terracotta/10 px-3 py-1 rounded-full">
              Our Story
            </span>
            
            <h2 className="font-serif text-4xl lg:text-5xl font-bold text-cozy-charcoal tracking-tight">
              A Quiet Corner That Feels Like Home
            </h2>

            <div className="space-y-4 text-cozy-stone text-sm sm:text-base leading-relaxed">
              <p>
                Tucked inside the serene campus of <strong className="text-cozy-charcoal font-semibold">House of Hiranandani</strong>, Cafe Baha is where simplicity meets warmth. It's a sanctuary from the bustling Bannerghatta Road, designed specifically to feel like a comfortable extension of your own living room.
              </p>
              <p>
                Whether you're stopping by for a comforting breakfast, checking off tasks from your laptop with clean, continuous Wi-Fi, or sharing a slow cup of tea with friends, you'll find a welcoming environment. No pretense, no rush — just good food, cozy seating, and a calm place to genuinely unwind.
              </p>
            </div>

            {/* Core Values / Features checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="flex items-start gap-3">
                <div className="h-8 w-8 rounded-full bg-cozy-green/10 flex items-center justify-center text-cozy-green shrink-0">
                  <Home className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-sm text-cozy-charcoal">Home-Style Comfort</h4>
                  <p className="text-xs text-cozy-stone mt-0.5">Plush, relaxed seating built for long and comfortable stays.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="h-8 w-8 rounded-full bg-cozy-green/10 flex items-center justify-center text-cozy-green shrink-0">
                  <Coffee className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-sm text-cozy-charcoal">Simple, Honest Recipes</h4>
                  <p className="text-xs text-cozy-stone mt-0.5">Fresh, slow-cooked meals bursting with rich, real flavors.</p>
                </div>
              </div>
            </div>

            {/* Testimonials Block */}
            <div className="pt-6 border-t border-[#e1dacb] space-y-4">
              <span className="block text-[10px] font-mono text-cozy-stone uppercase tracking-widest">WHAT GUESTS SAY</span>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {CAFE_REVIEWS.map((review) => (
                  <div key={review.id} className="bg-warm-cream border border-[#e1dacb] rounded-xl p-4 flex flex-col justify-between text-xs">
                    <p className="text-cozy-stone leading-relaxed italic">
                      "{review.text}"
                    </p>
                    <div className="mt-3 pt-2 border-t border-[#eee9df] flex justify-between items-center text-[10px] font-semibold">
                      <span className="text-cozy-charcoal">{review.author}</span>
                      <span className="text-[#f59e0b]">★ {review.rating}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
