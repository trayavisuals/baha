import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Laptop, Eye, HelpCircle, CheckCircle2 } from 'lucide-react';

interface AmbianceTab {
  id: string;
  title: string;
  icon: React.ReactNode;
  heading: string;
  description: string;
  image: string;
  details: string[];
}

export default function Ambiance() {
  const [activeTab, setActiveTab] = useState<string>('pet-friendly');

  const tabs: AmbianceTab[] = [
    {
      id: 'pet-friendly',
      title: 'Pet-Friendly Space',
      icon: <Heart className="w-4 h-4" />,
      heading: 'Pets Welcome, Always',
      description: 'We believe a neighborhood space is incomplete without your furry companions. Our outdoor garden seating area is fully pet-friendly, equipped with water bowls, fresh air, and absolute comfort for your pets.',
      image: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=800&q=80',
      details: ['Dedicated pet-friendly outdoor area', 'Free treats and fresh water bowls', 'Warm, welcoming environment for pets of all sizes']
    },
    {
      id: 'cozy-seating',
      title: 'Relaxed & Work-Friendly',
      icon: <Laptop className="w-4 h-4" />,
      heading: 'Slow Mornings & Silent Focus',
      description: 'With plush, supportive armchairs, ample charging sockets, and high-speed fiber internet, Cafe Baha is an ideal quiet work sanctuary. No loud music or hectic atmosphere — just peace, calm, and fresh brew.',
      image: 'https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=800&q=80',
      details: ['Quiet zones with continuous high-speed Wi-Fi', 'Warm, natural ambient lighting', 'Plush, ergonomic seating arrangements']
    },
    {
      id: 'open-kitchen',
      title: 'Open Kitchen View',
      icon: <Eye className="w-4 h-4" />,
      heading: 'Transparency You Can Taste',
      description: 'Our open-style kitchen is a testament to our authenticity. Watch our chefs whip up fluffy Peri-Peri omelettes or slow-simmer the Arrabiata pasta sauce with fresh ingredients. Every single recipe is real, made with love.',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
      details: ['Highest kitchen hygiene standard', 'All foods prepared fresh to order', 'Premium, locally sourced organic produce']
    }
  ];

  const currentTab = tabs.find((t) => t.id === activeTab) || tabs[0];

  return (
    <section id="ambiance-section" className="py-24 bg-warm-beige border-t border-[#e8e2d5]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-cozy-terracotta bg-cozy-terracotta/10 px-3 py-1 rounded-full">
            The Vibe
          </span>
          <h2 className="mt-4 font-serif text-4xl lg:text-5xl font-bold text-cozy-charcoal tracking-tight">
            Cozy, Calm, Pet-Friendly
          </h2>
          <p className="mt-4 text-cozy-stone text-sm lg:text-base leading-relaxed">
            With relaxed seating, an open kitchen, and a pet-friendly atmosphere, Cafe Baha is built for slow mornings, casual catch-ups, or working quietly over coffee.
          </p>
        </div>

        {/* Tab Selection Row */}
        <div className="flex flex-wrap justify-center gap-2 max-w-lg mx-auto mb-12">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              id={`ambiance-tab-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all duration-300 border cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-cozy-terracotta text-white border-cozy-terracotta shadow-md'
                  : 'bg-warm-cream text-cozy-stone border-[#e1dacb] hover:border-cozy-stone'
              }`}
            >
              {tab.icon}
              <span>{tab.title}</span>
            </button>
          ))}
        </div>

        {/* Dynamic Display Panel */}
        <div className="bg-warm-cream border border-[#e1dacb] rounded-3xl p-6 lg:p-12 shadow-sm overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTab.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            >
              {/* Graphic Left */}
              <div className="lg:col-span-6 relative">
                <div className="relative rounded-2xl overflow-hidden border border-[#d4cfc5] shadow-md h-72 sm:h-96">
                  <img
                    src={currentTab.image}
                    alt={currentTab.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Details Right */}
              <div className="lg:col-span-6 space-y-6 text-left">
                <h3 className="font-serif text-3xl font-bold text-cozy-charcoal">
                  {currentTab.heading}
                </h3>
                
                <p className="text-cozy-stone text-sm sm:text-base leading-relaxed">
                  {currentTab.description}
                </p>

                {/* Bullets */}
                <ul className="space-y-3 pt-3">
                  {currentTab.details.map((detail, index) => (
                    <li key={index} className="flex items-center gap-3 text-xs sm:text-sm text-cozy-charcoal font-medium">
                      <CheckCircle2 className="w-5 h-5 text-cozy-green shrink-0" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
