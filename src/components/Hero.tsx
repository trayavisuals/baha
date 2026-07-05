import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Coffee, Heart, ShieldCheck, Sparkles } from 'lucide-react';

interface HeroProps {
  onOpenReservation: () => void;
}

export default function Hero({ onOpenReservation }: HeroProps) {
  return (
    <section id="hero-section" className="relative pt-32 lg:pt-40 pb-20 overflow-hidden bg-warm-beige">
      {/* Absolute Decorative Blobs to give a premium soft, cozy look */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-cozy-terracotta/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[350px] h-[350px] rounded-full bg-cozy-green/5 blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Text Content Block */}
          <div className="lg:col-span-7 text-left space-y-6 lg:pr-8">
            
            {/* Tagline/Eyebrow */}
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#eae4d8] text-cozy-stone rounded-full text-xs font-semibold tracking-wider uppercase">
              <Sparkles className="w-3.5 h-3.5 text-cozy-terracotta" />
              <span>Akshayanagar, Bannerghatta Road</span>
            </div>

            {/* Headline */}
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-cozy-charcoal leading-[1.1]">
              Cafe Baha — <br />
              <span className="font-serif-italic font-normal text-cozy-terracotta">Simple, Comforting, Real</span>
            </h1>

            {/* Subheadline */}
            <p className="text-cozy-stone text-base sm:text-lg lg:text-xl leading-relaxed max-w-xl">
              A cozy neighbourhood cafe in Akshayanagar, Bannerghatta Road. A quiet spot built for slow mornings, comforting favorites, and genuine local warmth.
            </p>

            {/* Key Quick Details */}
            <div className="grid grid-cols-3 gap-4 py-3 max-w-md border-y border-[#e1dacb] my-4">
              <div>
                <span className="block text-[10px] font-mono text-cozy-stone uppercase tracking-widest">Opening Hours</span>
                <span className="block font-semibold text-xs text-cozy-charcoal mt-1">Daily 7 AM – 10 PM</span>
              </div>
              <div>
                <span className="block text-[10px] font-mono text-cozy-stone uppercase tracking-widest">Vibe</span>
                <span className="block font-semibold text-xs text-cozy-charcoal mt-1">Pet-Friendly & Warm</span>
              </div>
              <div>
                <span className="block text-[10px] font-mono text-cozy-stone uppercase tracking-widest">Location</span>
                <span className="block font-semibold text-xs text-cozy-charcoal mt-1">Hiranandani, Ground Flr</span>
              </div>
            </div>

            {/* CTA block */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                id="hero-reserve-cta"
                onClick={onOpenReservation}
                className="rounded-xl bg-cozy-green hover:bg-cozy-green/90 text-white font-semibold px-8 py-4 text-sm transition-all duration-300 shadow-md hover:shadow-lg flex items-center gap-2 group cursor-pointer"
              >
                <span>Reserve a Table</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
              
              <button
                id="hero-scroll-menu"
                onClick={() => document.getElementById('menu-section')?.scrollIntoView({ behavior: 'smooth' })}
                className="rounded-xl bg-transparent border border-[#d4cfc5] hover:border-cozy-stone text-cozy-charcoal font-semibold px-7 py-4 text-sm transition-all duration-300 hover:bg-warm-cream cursor-pointer"
              >
                View Menu Highlights
              </button>
            </div>
          </div>

          {/* Graphical/Image Block */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Backing decorative frame to feel premium and tailored */}
              <div className="absolute -inset-4 bg-warm-cream border border-[#e1dacb] rounded-3xl -rotate-2 scale-95 pointer-events-none" />
              
              {/* Main image container */}
              <div className="relative rounded-2xl overflow-hidden border border-[#d4cfc5] shadow-xl rotate-1">
                <img
                  src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80"
                  alt="Cafe Baha Interior"
                  referrerPolicy="no-referrer"
                  className="w-full h-[400px] object-cover hover:scale-102 transition-transform duration-700"
                />
              </div>

              {/* Float Card: Quality and comfort claim */}
              <div className="absolute -bottom-6 -left-6 bg-warm-beige border border-[#e8e2d5] rounded-xl p-4 shadow-lg max-w-[200px] rotate-[-2deg] hidden sm:block">
                <div className="flex items-center gap-2 text-cozy-terracotta mb-1">
                  <Coffee className="w-5 h-5" />
                  <span className="font-serif font-black text-sm">Real Flavour</span>
                </div>
                <p className="text-[10px] text-cozy-stone leading-relaxed">
                  Genuinely slow-cooked recipes, fresh brewing, and fresh local ingredients.
                </p>
              </div>

              {/* Float Card: Tucked Inside Hiranandani */}
              <div className="absolute top-6 -right-6 bg-warm-cream border border-[#e8e2d5] rounded-xl p-3.5 shadow-md max-w-[170px] rotate-[3deg] hidden sm:block">
                <p className="font-serif font-bold text-xs text-cozy-charcoal">Quiet Sanctuary</p>
                <p className="text-[10px] text-cozy-stone mt-1">
                  Tucked away inside the quiet campus of House of Hiranandani.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
