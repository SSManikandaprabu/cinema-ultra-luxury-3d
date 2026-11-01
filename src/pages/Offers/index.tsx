import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Tag, Sparkles, Copy, Check, ShieldCheck } from 'lucide-react';
import { MOCK_OFFERS } from '../../data/mockData';
import { useBookingStore } from '../../store/useBookingStore';

export const OffersPage: React.FC = () => {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const applyOffer = useBookingStore((s) => s.applyOffer);

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    applyOffer(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2500);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0C] pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full glass-cinema-gold text-xs font-mono uppercase tracking-[0.3em] text-[#D4AF37] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Patron Privileges</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-black text-gold-gradient tracking-tight">
            Exclusive Invitations & Vouchers
          </h1>
          <p className="text-xs sm:text-sm text-[#77747A] mt-2">
            Complimentary upgrades, private lounge admissions, and seasonal concessions discounts.
          </p>
        </div>

        {/* Offers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_OFFERS.map((offer) => (
            <motion.div
              key={offer.id}
              whileHover={{ y: -6 }}
              className="glass-cinema-velvet rounded-2xl p-6 border border-[#D4AF37]/35 shadow-xl flex flex-col justify-between group relative overflow-hidden"
            >
              {/* Gold Top Accent Line */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />

              <div>
                <div className="flex items-center justify-between pb-3 border-b border-[#300812]">
                  <span className="text-[10px] font-mono uppercase text-[#D4AF37] tracking-wider">
                    Privilege Voucher
                  </span>
                  <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-950/50 px-2 py-0.5 rounded border border-emerald-500/30">
                    {offer.discountPercent}% OFF
                  </span>
                </div>

                <h3 className="font-serif font-bold text-lg text-[#F5EFE6] mt-3 group-hover:text-gold-gradient transition-colors">
                  {offer.title}
                </h3>
                <p className="text-xs text-[#B3B0B8] mt-2 leading-relaxed">
                  {offer.description}
                </p>

                <p className="text-[10px] text-[#77747A] mt-3 italic">
                  * {offer.terms}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#300812] flex items-center justify-between">
                <div>
                  <span className="text-[9px] font-mono uppercase text-[#77747A] block">
                    Promo Code
                  </span>
                  <span className="font-mono font-bold text-sm text-[#E8D49A]">
                    {offer.code}
                  </span>
                </div>

                <button
                  onClick={() => handleCopy(offer.code)}
                  className="px-4 py-2 rounded-xl bg-[#300812] hover:bg-[#5B0F1E] border border-[#D4AF37]/40 text-[#E8D49A] text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 transition-all"
                >
                  {copiedCode === offer.code ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy & Apply</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
