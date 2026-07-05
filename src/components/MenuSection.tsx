import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ShoppingBag, Plus, Minus, ArrowRight, Check, ShoppingCart, Trash2 } from 'lucide-react';
import { MENU_ITEMS } from '../data';
import { MenuItem } from '../types';

interface MenuSectionProps {
  onOpenReservation: () => void;
}

export default function MenuSection({ onOpenReservation }: MenuSectionProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'food' | 'beverage'>('all');
  const [cart, setCart] = useState<{ item: MenuItem; quantity: number; selectedOptions: Record<string, string> }[]>([]);
  const [customizingItem, setCustomizingItem] = useState<MenuItem | null>(null);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [addedItemName, setAddedItemName] = useState<string | null>(null);

  const filteredItems = MENU_ITEMS.filter((item) => {
    if (activeTab === 'all') return true;
    return item.category === activeTab;
  });

  const handleOpenCustomizer = (item: MenuItem) => {
    if (item.options && item.options.length > 0) {
      setCustomizingItem(item);
      const defaults: Record<string, string> = {};
      item.options.forEach((opt) => {
        defaults[opt.name] = opt.choices[0];
      });
      setSelectedOptions(defaults);
    } else {
      // Quick add to cart
      addToCart(item, {});
    }
  };

  const handleOptionChange = (optionName: string, choice: string) => {
    setSelectedOptions((prev) => ({ ...prev, [optionName]: choice }));
  };

  const addToCart = (item: MenuItem, options: Record<string, string>) => {
    // Check if duplicate with same options
    const existingIndex = cart.findIndex(
      (cartItem) =>
        cartItem.item.id === item.id &&
        JSON.stringify(cartItem.selectedOptions) === JSON.stringify(options)
    );

    if (existingIndex > -1) {
      const updated = [...cart];
      updated[existingIndex].quantity += 1;
      setCart(updated);
    } else {
      setCart([...cart, { item, quantity: 1, selectedOptions: options }]);
    }

    setCustomizingItem(null);
    setAddedItemName(item.name);
    setTimeout(() => {
      setAddedItemName(null);
    }, 2000);
  };

  const updateQuantity = (index: number, delta: number) => {
    const updated = [...cart];
    updated[index].quantity += delta;
    if (updated[index].quantity <= 0) {
      updated.splice(index, 1);
    }
    setCart(updated);
  };

  const clearCart = () => setCart([]);

  const cartTotal = cart.reduce((acc, curr) => {
    // Check if options added price
    let basePrice = curr.item.price;
    Object.keys(curr.selectedOptions).forEach((key) => {
      const value = curr.selectedOptions[key];
      const match = value.match(/\+₹(\d+)/);
      if (match) {
        basePrice += parseInt(match[1]);
      }
    });
    return acc + basePrice * curr.quantity;
  }, 0);

  const getWhatsAppOrderLink = () => {
    let orderText = `Hi Cafe Baha! I'd like to place an order from my table:\n\n`;
    cart.forEach((cartItem) => {
      let basePrice = cartItem.item.price;
      const opts = Object.keys(cartItem.selectedOptions)
        .map((key) => {
          const val = cartItem.selectedOptions[key];
          const match = val.match(/\+₹(\d+)/);
          if (match) basePrice += parseInt(match[1]);
          return `${key}: ${val}`;
        })
        .join(', ');

      orderText += `• ${cartItem.quantity}x ${cartItem.item.name} ${
        opts ? `(${opts})` : ''
      } - ₹${basePrice * cartItem.quantity}\n`;
    });
    orderText += `\nTotal Amount: ₹${cartTotal}\n\nCan I have this at my table?`;
    return `https://wa.me/918277000000?text=${encodeURIComponent(orderText)}`;
  };

  return (
    <section id="menu-section" className="py-24 bg-warm-cream border-t border-[#e8e2d5]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-cozy-terracotta bg-cozy-terracotta/10 px-3 py-1 rounded-full">
            Customer Favourites
          </span>
          <h2 className="mt-4 font-serif text-4xl lg:text-5xl font-bold text-cozy-charcoal tracking-tight">
            What Keeps People Coming Back
          </h2>
          <p className="mt-4 text-cozy-stone text-sm lg:text-base leading-relaxed">
            From our golden cheesy omelettes to our rich, fragrant pastas, here are the simple, comforting, and real flavors loved by Akshayanagar.
          </p>
        </div>

        {/* Tab Controls & Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
          
          {/* Menu Items (2 columns on lg screens) */}
          <div className="lg:col-span-2 space-y-8">
            <div className="flex justify-center lg:justify-start gap-2 border-b border-[#e1dacb] pb-4">
              {(['all', 'food', 'beverage'] as const).map((tab) => (
                <button
                  key={tab}
                  id={`tab-${tab}`}
                  onClick={() => setActiveTab(tab)}
                  className={`px-5 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                    activeTab === tab
                      ? 'bg-cozy-green text-white shadow-sm'
                      : 'text-cozy-stone hover:bg-[#eae4d8] hover:text-cozy-charcoal'
                  }`}
                >
                  {tab === 'all' ? 'All Items' : tab === 'food' ? 'Comfort Eats' : 'Refreshing Drinks'}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  id={`menu-item-${item.id}`}
                  className="group relative rounded-2xl bg-warm-beige border border-[#e1dacb] overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col h-full"
                >
                  {/* Image Block */}
                  <div className="relative h-48 overflow-hidden bg-warm-cream">
                    <img
                      src={item.image}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {item.popular && (
                      <div className="absolute top-3 left-3 bg-cozy-terracotta text-white text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full shadow-sm flex items-center gap-1">
                        <Sparkles className="w-3 h-3" />
                        <span>Must Try</span>
                      </div>
                    )}
                    <div className="absolute bottom-3 right-3 bg-warm-beige/95 backdrop-blur-sm px-3 py-1 rounded-lg text-xs font-bold text-cozy-charcoal shadow-sm">
                      ₹{item.price}
                    </div>
                  </div>

                  {/* Body Info */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-serif font-bold text-lg text-cozy-charcoal group-hover:text-cozy-terracotta transition-colors">
                        {item.name}
                      </h3>
                      <p className="mt-2 text-xs text-cozy-stone leading-relaxed line-clamp-2">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-5 pt-3 border-t border-[#eee9df] flex items-center justify-between">
                      <span className="text-[10px] font-mono tracking-wider text-cozy-stone uppercase">
                        {item.category === 'food' ? '🍳 Food' : '☕ Beverage'}
                      </span>
                      <button
                        id={`btn-add-${item.id}`}
                        onClick={() => handleOpenCustomizer(item)}
                        className="rounded-lg bg-cozy-green/10 hover:bg-cozy-green text-cozy-green hover:text-white px-3 py-1.5 text-xs font-semibold transition-all duration-300 flex items-center gap-1 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>{item.options ? 'Customize' : 'Add'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Order & Booking Widget */}
          <div className="lg:col-span-1 space-y-6">
            
            {/* Added Toast Notification */}
            <AnimatePresence>
              {addedItemName && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-xl p-3 flex items-center gap-2"
                >
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Added <strong>{addedItemName}</strong> to order tray!</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Order Tray Box */}
            <div className="rounded-2xl bg-warm-beige border border-[#e1dacb] p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-[#e1dacb] pb-3">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-cozy-terracotta" />
                  <h3 className="font-serif font-bold text-base text-cozy-charcoal">Order Tray</h3>
                </div>
                {cart.length > 0 && (
                  <button
                    id="clear-cart-btn"
                    onClick={clearCart}
                    className="text-[10px] font-semibold text-rose-600 hover:text-rose-700 uppercase tracking-wider flex items-center gap-1 transition-colors"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Clear All</span>
                  </button>
                )}
              </div>

              {cart.length === 0 ? (
                <div className="text-center py-8 text-cozy-stone">
                  <div className="mx-auto w-12 h-12 rounded-full bg-warm-cream flex items-center justify-center mb-3 text-cozy-stone">
                    <ShoppingCart className="w-5 h-5 opacity-40" />
                  </div>
                  <p className="text-xs">Your tray is empty.</p>
                  <p className="text-[10px] mt-1 text-cozy-stone/80">Add custom favourites to preview pricing and order directly over WhatsApp.</p>
                </div>
              ) : (
                <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
                  {cart.map((cartItem, idx) => {
                    let unitPrice = cartItem.item.price;
                    const opts = Object.keys(cartItem.selectedOptions)
                      .map((key) => {
                        const val = cartItem.selectedOptions[key];
                        const match = val.match(/\+₹(\d+)/);
                        if (match) unitPrice += parseInt(match[1]);
                        return val.replace(/\s\(\+₹\d+\)/, ''); // Clean price tag
                      });

                    return (
                      <div key={idx} className="bg-warm-cream rounded-lg p-3 flex items-start justify-between gap-3 text-xs border border-[#eae4d8]">
                        <div className="space-y-1">
                          <p className="font-bold text-cozy-charcoal">{cartItem.item.name}</p>
                          {opts.length > 0 && (
                            <p className="text-[10px] text-cozy-stone leading-relaxed">
                              {opts.join(', ')}
                            </p>
                          )}
                          <p className="text-cozy-terracotta font-mono text-[11px] font-bold mt-1">
                            ₹{unitPrice * cartItem.quantity}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 border border-[#d4cfc5] bg-warm-beige rounded-md px-1.5 py-0.5">
                          <button
                            id={`cart-minus-${idx}`}
                            onClick={() => updateQuantity(idx, -1)}
                            className="text-cozy-stone hover:text-cozy-charcoal p-0.5"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="font-semibold text-cozy-charcoal px-1">{cartItem.quantity}</span>
                          <button
                            id={`cart-plus-${idx}`}
                            onClick={() => updateQuantity(idx, 1)}
                            className="text-cozy-stone hover:text-cozy-charcoal p-0.5"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    );
                  })}

                  {/* Summary Footer */}
                  <div className="pt-3 border-t border-[#e1dacb] space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-semibold text-cozy-stone">Total amount:</span>
                      <span className="font-mono font-bold text-cozy-charcoal text-base">₹{cartTotal}</span>
                    </div>

                    <a
                      id="whatsapp-order-btn"
                      href={getWhatsAppOrderLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full rounded-xl bg-[#25D366] hover:bg-[#20ba5a] text-white py-2.5 text-xs font-semibold transition-all duration-300 flex items-center justify-center gap-2 shadow-sm"
                    >
                      <span>Order on WhatsApp</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* Quick table reserve pitch */}
            <div className="rounded-2xl bg-cozy-green/5 border border-cozy-green/20 p-5 space-y-3 text-center">
              <h4 className="font-serif font-bold text-sm text-cozy-green">Planning a visit to Cafe Baha?</h4>
              <p className="text-xs text-cozy-stone leading-relaxed">
                Save your table in advance! Perfect cozy spaces and our friendly team will be ready for you.
              </p>
              <button
                id="menu-reserve-cta"
                onClick={onOpenReservation}
                className="w-full rounded-xl bg-cozy-green hover:bg-cozy-green/90 text-white font-medium py-2.5 text-xs transition-all duration-300 shadow-sm cursor-pointer"
              >
                Reserve a Table
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Customizable Drawer Modal */}
      <AnimatePresence>
        {customizingItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCustomizingItem(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-md overflow-hidden rounded-2xl bg-warm-beige border border-[#e8e2d5] shadow-2xl z-10 text-cozy-charcoal"
            >
              {/* Customizer Header */}
              <div className="bg-warm-cream border-b border-[#e8e2d5] p-5">
                <h3 className="font-serif text-xl font-bold text-cozy-charcoal">{customizingItem.name}</h3>
                <p className="text-xs text-cozy-stone mt-1">Customize your comforting favorite</p>
              </div>

              {/* Customizer Options */}
              <div className="p-6 space-y-5 max-h-[50vh] overflow-y-auto">
                {customizingItem.options?.map((option) => (
                  <div key={option.name} className="space-y-2">
                    <span className="block text-xs font-semibold uppercase tracking-wider text-cozy-stone">
                      {option.name}
                    </span>
                    <div className="grid grid-cols-1 gap-2">
                      {option.choices.map((choice) => {
                        const isSelected = selectedOptions[option.name] === choice;
                        return (
                          <button
                            key={choice}
                            id={`option-${option.name}-${choice}`}
                            onClick={() => handleOptionChange(option.name, choice)}
                            className={`w-full text-left rounded-lg p-3 text-xs font-medium border transition-all duration-300 flex items-center justify-between ${
                              isSelected
                                ? 'bg-cozy-green/5 border-cozy-green text-cozy-green'
                                : 'bg-warm-beige border-[#d4cfc5] text-cozy-charcoal hover:border-cozy-stone'
                            }`}
                          >
                            <span>{choice}</span>
                            {isSelected && <Check className="w-4 h-4 text-cozy-green stroke-[3]" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              {/* Customizer Footer */}
              <div className="bg-warm-cream border-t border-[#e8e2d5] p-5 flex items-center justify-between gap-4">
                <button
                  id="customizer-cancel"
                  onClick={() => setCustomizingItem(null)}
                  className="px-4 py-2.5 text-xs font-semibold text-cozy-stone hover:text-cozy-charcoal transition-colors"
                >
                  Cancel
                </button>
                <button
                  id="customizer-confirm"
                  onClick={() => addToCart(customizingItem, selectedOptions)}
                  className="flex-1 rounded-xl bg-cozy-green hover:bg-cozy-green/90 text-white font-medium py-3 text-xs transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>Add to Order Tray</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
