import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Minus, UtensilsCrossed, Sparkles } from 'lucide-react';
import { Snack } from '../../types';
import { MOCK_SNACKS } from '../../data/mockData';
import { useBookingStore } from '../../store/useBookingStore';

export const SnacksSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'All' | 'Indian Gourmet' | 'Popcorn' | 'Beverages' | 'Combos' | 'Desserts'>('All');
  const { selectedSnacks, addSnack, removeSnack, updateSnackQuantity } = useBookingStore();

  const categories = ['All', 'Indian Gourmet', 'Popcorn', 'Beverages', 'Combos', 'Desserts'] as const;

  const filteredSnacks = activeCategory === 'All'
    ? MOCK_SNACKS
    : MOCK_SNACKS.filter((s) => s.category === activeCategory);

  const getItemQuantity = (snackId: string) => {
    const found = selectedSnacks.find((item) => item.snack.id === snackId);
    return found ? found.quantity : 0;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#D4AF37]">
            <UtensilsCrossed className="w-3.5 h-3.5" />
            <span>Gourmet In-Seat Dining & Concessions</span>
          </div>
          <h2 className="font-serif text-2xl font-bold text-[#F5EFE6] mt-1">
            Artisanal Refreshments
          </h2>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-[#D4AF37] to-[#E8D49A] text-[#0A0A0C] font-semibold shadow-gold-glow'
                  : 'glass-cinema text-[#B3B0B8] hover:text-[#F5EFE6] hover:border-[#D4AF37]/40'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Concessions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredSnacks.map((snack) => {
          const qty = getItemQuantity(snack.id);
          return (
            <motion.div
              key={snack.id}
              layout
              className="glass-cinema rounded-xl p-3.5 border border-[#D4AF37]/20 hover:border-[#D4AF37]/50 transition-all flex gap-3.5 items-center group relative overflow-hidden"
            >
              {snack.popular && (
                <div className="absolute top-2 right-2 bg-[#5B0F1E] border border-[#D4AF37]/60 text-[#E8D49A] text-[9px] font-mono px-2 py-0.5 rounded-full flex items-center gap-1 shadow-sm">
                  <Sparkles className="w-2.5 h-2.5" />
                  <span>VIP Pick</span>
                </div>
              )}

              {/* Product Thumbnail */}
              <img
                src={snack.image}
                alt={snack.name}
                className="w-20 h-20 rounded-lg object-cover border border-white/10 group-hover:scale-105 transition-transform flex-shrink-0"
                loading="lazy"
              />

              {/* Product Details */}
              <div className="flex flex-col flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" title="Vegetarian" />
                  <h4 className="font-serif font-bold text-xs text-[#F5EFE6] truncate">
                    {snack.name}
                  </h4>
                </div>
                <p className="text-[11px] text-[#77747A] line-clamp-2 mt-1 leading-relaxed">
                  {snack.description}
                </p>

                <div className="flex items-center justify-between mt-3">
                  <span className="font-mono text-sm font-bold text-[#E8D49A]">
                    ₹{snack.price}
                  </span>

                  {/* Quantity selector */}
                  {qty === 0 ? (
                    <button
                      onClick={() => addSnack(snack)}
                      className="px-3 py-1 rounded-lg bg-[#300812] hover:bg-[#5B0F1E] border border-[#D4AF37]/40 text-[#E8D49A] text-xs font-semibold uppercase tracking-wider transition-all"
                    >
                      Add +
                    </button>
                  ) : (
                    <div className="flex items-center gap-2 bg-[#1A0307] border border-[#D4AF37]/50 rounded-lg p-1">
                      <button
                        onClick={() => updateSnackQuantity(snack.id, qty - 1)}
                        className="w-5 h-5 rounded flex items-center justify-center text-[#B3B0B8] hover:text-[#E8D49A] hover:bg-white/10"
                        title="Reduce"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-mono font-bold text-[#E8D49A] min-w-[16px] text-center">
                        {qty}
                      </span>
                      <button
                        onClick={() => addSnack(snack)}
                        className="w-5 h-5 rounded flex items-center justify-center text-[#B3B0B8] hover:text-[#E8D49A] hover:bg-white/10"
                        title="Increase"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
