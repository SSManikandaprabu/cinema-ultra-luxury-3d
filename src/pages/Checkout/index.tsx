import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Ticket,
  Tag,
  CheckCircle,
  ShieldCheck,
  UtensilsCrossed,
  Sparkles,
} from 'lucide-react';
import { useBookingStore } from '../../store/useBookingStore';
import { SnacksSection } from '../../components/checkout/SnacksSection';
import { CustomerAndPaymentForm } from '../../components/checkout/CustomerAndPaymentForm';
import { Booking } from '../../types';

export const CheckoutPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    selectedMovie,
    selectedCinema,
    selectedShowtime,
    selectedDate,
    selectedSeats,
    selectedSnacks,
    appliedOffer,
    applyOffer,
    removeOffer,
    getPricing,
  } = useBookingStore();

  const [promoInput, setPromoInput] = useState('');
  const [promoMessage, setPromoMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const pricing = getPricing();

  // If no seats selected, redirect back to seat selection
  if (selectedSeats.length === 0) {
    return (
      <div className="min-h-screen bg-[#0A0A0C] flex flex-col items-center justify-center p-6 text-center">
        <Ticket className="w-16 h-16 text-[#5B0F1E] mb-4" />
        <h2 className="font-serif text-2xl font-bold text-[#F5EFE6]">
          No Seats Selected
        </h2>
        <p className="text-xs text-[#77747A] mt-2 mb-6 max-w-sm">
          Please select your preferred cinema seats before proceeding to checkout.
        </p>
        <button
          onClick={() => navigate('/seat-selection')}
          className="px-6 py-3 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E8D49A] text-[#0A0A0C] text-xs font-bold uppercase tracking-widest shadow-gold-glow"
        >
          Return to Seat Selection
        </button>
      </div>
    );
  }

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput.trim()) return;
    const result = applyOffer(promoInput);
    if (result.success) {
      setPromoMessage({ type: 'success', text: result.message });
    } else {
      setPromoMessage({ type: 'error', text: result.message });
    }
  };

  const handleSuccess = (booking: Booking) => {
    navigate(`/ticket/${booking.id}`, { state: { booking } });
  };

  return (
    <div className="min-h-screen bg-[#0A0A0C] pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center gap-4 pb-6 mb-8 border-b border-[#300812]">
          <button
            onClick={() => navigate(-1)}
            className="p-2.5 rounded-full glass-cinema hover:border-[#D4AF37] text-[#B3B0B8] hover:text-[#E8D49A] transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono uppercase tracking-[0.3em] text-[#D4AF37]">
                Step 2 of 2
              </span>
            </div>
            <h1 className="font-serif text-2xl md:text-3xl font-extrabold text-[#F5EFE6] mt-0.5">
              Concessions & Final Authorization
            </h1>
          </div>
        </div>

        {/* 2-Column Checkout Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Left 2 Columns: Concessions & Payment */}
          <div className="lg:col-span-2 space-y-10">
            {/* 1. Gourmet Concessions */}
            <SnacksSection />

            {/* 2. Customer Form & Mock Payment Gateway */}
            <CustomerAndPaymentForm onSuccess={handleSuccess} />
          </div>

          {/* Right Column: Live Booking Dossier & Voucher Promo */}
          <div className="lg:col-span-1 space-y-6 sticky top-24">
            {/* Voucher Code Box */}
            <div className="glass-cinema rounded-2xl p-5 border border-[#D4AF37]/30 shadow-xl">
              <div className="flex items-center gap-2 text-xs font-mono uppercase text-[#D4AF37] mb-2">
                <Tag className="w-3.5 h-3.5" />
                <span>Privilege Voucher Code</span>
              </div>

              {appliedOffer ? (
                <div className="p-3 rounded-xl bg-[#5B0F1E]/40 border border-[#D4AF37]/50 flex items-center justify-between">
                  <div>
                    <span className="font-mono text-xs font-bold text-[#E8D49A]">
                      {appliedOffer.code}
                    </span>
                    <span className="text-[10px] text-[#B3B0B8] block">
                      {appliedOffer.title} ({appliedOffer.discountPercent}% Off)
                    </span>
                  </div>
                  <button
                    onClick={removeOffer}
                    className="text-xs text-red-400 hover:text-red-300 font-mono underline"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyPromo} className="space-y-2">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="Try VELVETVIP or ROYALGOLD"
                      className="w-full px-3 py-2 rounded-xl bg-[#17151C] border border-[#D4AF37]/25 text-xs text-[#F5EFE6] uppercase font-mono placeholder:normal-case placeholder-[#77747A] focus:outline-none focus:border-[#D4AF37]"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-xl bg-[#300812] hover:bg-[#5B0F1E] border border-[#D4AF37]/40 text-[#E8D49A] text-xs font-bold uppercase tracking-wider"
                    >
                      Apply
                    </button>
                  </div>

                  {promoMessage && (
                    <p
                      className={`text-[11px] ${
                        promoMessage.type === 'success' ? 'text-emerald-400' : 'text-red-400'
                      }`}
                    >
                      {promoMessage.text}
                    </p>
                  )}
                </form>
              )}
            </div>

            {/* Order Summary Dossier */}
            <div className="glass-cinema-velvet rounded-2xl p-6 border border-[#D4AF37]/40 shadow-2xl space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#300812]">
                <h3 className="font-serif text-base font-bold text-[#F5EFE6]">
                  Order Summary
                </h3>
                <span className="text-[10px] font-mono uppercase text-[#D4AF37]">
                  {selectedSeats.length} Seats
                </span>
              </div>

              {/* Movie info */}
              <div className="flex gap-3 items-center">
                <img
                  src={selectedMovie?.poster}
                  alt={selectedMovie?.title}
                  className="w-12 h-16 object-cover rounded-lg border border-[#D4AF37]/30"
                />
                <div>
                  <h4 className="font-serif font-bold text-xs text-[#F5EFE6] line-clamp-1">
                    {selectedMovie?.title}
                  </h4>
                  <span className="text-[11px] text-[#D4AF37] block mt-0.5">
                    {selectedCinema.name}
                  </span>
                  <span className="text-[10px] font-mono text-[#77747A] block">
                    {selectedDate} • {selectedShowtime?.startTime}
                  </span>
                </div>
              </div>

              {/* Seats string */}
              <div className="pt-2 text-xs flex justify-between text-[#B3B0B8]">
                <span>Seats:</span>
                <span className="font-mono text-[#E8D49A] font-bold">
                  {selectedSeats.map((s) => s.id).join(', ')}
                </span>
              </div>

              {/* Snacks list */}
              {selectedSnacks.length > 0 && (
                <div className="pt-2 border-t border-[#300812] space-y-1.5 text-xs">
                  <span className="text-[10px] uppercase font-mono text-[#77747A] block">
                    Refreshments:
                  </span>
                  {selectedSnacks.map((item) => (
                    <div key={item.snack.id} className="flex justify-between text-[#B3B0B8]">
                      <span>
                        {item.snack.name} (x{item.quantity})
                      </span>
                      <span className="font-mono">
                        ₹{item.snack.price * item.quantity}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* Calculations */}
              <div className="pt-3 border-t border-[#300812] space-y-2 text-xs">
                <div className="flex justify-between text-[#B3B0B8]">
                  <span>Subtotal</span>
                  <span className="font-mono">₹{pricing.subtotal}</span>
                </div>
                <div className="flex justify-between text-[#77747A]">
                  <span>Convenience Fee</span>
                  <span className="font-mono">₹{pricing.convenienceFee}</span>
                </div>
                <div className="flex justify-between text-[#77747A]">
                  <span>Taxes (4% GST)</span>
                  <span className="font-mono">₹{pricing.taxes}</span>
                </div>
                {pricing.discount > 0 && (
                  <div className="flex justify-between text-emerald-400 font-semibold">
                    <span>Discount</span>
                    <span className="font-mono">-₹{pricing.discount}</span>
                  </div>
                )}
              </div>

              {/* Total Final */}
              <div className="pt-4 border-t border-[#300812] flex items-baseline justify-between">
                <span className="font-serif font-bold text-sm text-[#F5EFE6]">
                  Total Amount
                </span>
                <span className="font-serif text-2xl font-black text-gold-gradient">
                  ₹{pricing.total}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
