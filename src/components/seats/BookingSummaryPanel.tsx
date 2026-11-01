import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Ticket, ArrowRight, X, ShieldCheck, Film } from 'lucide-react';
import { useBookingStore } from '../../store/useBookingStore';

export const BookingSummaryPanel: React.FC = () => {
  const navigate = useNavigate();
  const {
    selectedMovie,
    selectedCinema,
    selectedShowtime,
    selectedDate,
    selectedSeats,
    toggleSeat,
    getPricing,
  } = useBookingStore();

  const pricing = getPricing();
  const hasSeats = selectedSeats.length > 0;

  const handleProceed = () => {
    if (!hasSeats) return;
    navigate('/checkout');
  };

  return (
    <div className="glass-cinema-velvet rounded-2xl p-6 border border-[#D4AF37]/40 shadow-2xl sticky top-24 flex flex-col justify-between">
      <div>
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#300812]">
          <div className="flex items-center gap-2">
            <Ticket className="w-5 h-5 text-[#D4AF37]" />
            <h3 className="font-serif text-lg font-bold text-[#F5EFE6]">
              Reservation Dossier
            </h3>
          </div>
          <span className="text-[10px] font-mono tracking-widest text-[#D4AF37] uppercase bg-[#5B0F1E]/50 px-2 py-0.5 rounded border border-[#D4AF37]/30">
            {selectedShowtime?.format || 'IMAX'}
          </span>
        </div>

        {/* Selected Movie & Theatre details */}
        <div className="py-4 border-b border-[#300812] flex gap-3.5 items-start">
          {selectedMovie && (
            <img
              src={selectedMovie.poster}
              alt={selectedMovie.title}
              className="w-14 h-20 object-cover rounded-lg border border-[#D4AF37]/30 shadow-md"
            />
          )}
          <div className="flex flex-col">
            <h4 className="font-serif font-bold text-sm text-[#F5EFE6] leading-snug line-clamp-1">
              {selectedMovie?.title || 'No Movie Selected'}
            </h4>
            <span className="text-xs text-[#D4AF37] font-medium mt-0.5">
              {selectedCinema.name}
            </span>
            <span className="text-[11px] text-[#77747A] mt-0.5">
              {selectedShowtime?.screenName}
            </span>
            <div className="text-[10px] font-mono text-[#B3B0B8] mt-1.5 flex items-center gap-1.5">
              <span className="text-[#E8D49A]">{selectedDate}</span>
              <span>•</span>
              <span className="text-[#E8D49A]">{selectedShowtime?.startTime}</span>
            </div>
          </div>
        </div>

        {/* Selected Seats Chips */}
        <div className="py-4 border-b border-[#300812]">
          <div className="flex items-center justify-between text-xs mb-2">
            <span className="text-[#B3B0B8]">Selected Seats</span>
            <span className="font-mono text-[#D4AF37] font-bold">
              {selectedSeats.length} / 8 Seats
            </span>
          </div>

          {selectedSeats.length === 0 ? (
            <div className="p-4 rounded-xl border border-dashed border-[#5B0F1E]/50 text-center text-xs text-[#77747A]">
              Click on available seats in the auditorium to reserve
            </div>
          ) : (
            <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto pr-1">
              {selectedSeats.map((seat) => (
                <div
                  key={seat.id}
                  className="px-2.5 py-1 rounded-lg bg-[#5B0F1E]/60 border border-[#D4AF37]/40 text-xs flex items-center gap-1.5 text-[#E8D49A] group"
                >
                  <span className="font-mono font-bold">{seat.id}</span>
                  <span className="text-[10px] text-[#B3B0B8]">₹{seat.price}</span>
                  <button
                    onClick={() => toggleSeat(seat.id)}
                    className="hover:text-red-400 p-0.5 focus:outline-none"
                    title="Remove seat"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Detailed Price Breakdown */}
        <div className="py-4 space-y-2 text-xs">
          <div className="flex justify-between text-[#B3B0B8]">
            <span>Seats Subtotal</span>
            <span className="font-mono">₹{selectedSeats.reduce((s, st) => s + st.price, 0)}</span>
          </div>
          {pricing.convenienceFee > 0 && (
            <div className="flex justify-between text-[#77747A]">
              <span>Convenience Fee</span>
              <span className="font-mono">₹{pricing.convenienceFee}</span>
            </div>
          )}
          {pricing.taxes > 0 && (
            <div className="flex justify-between text-[#77747A]">
              <span>Integrated GST (4%)</span>
              <span className="font-mono">₹{pricing.taxes}</span>
            </div>
          )}
          {pricing.discount > 0 && (
            <div className="flex justify-between text-emerald-400 font-semibold">
              <span>Privilege Discount</span>
              <span className="font-mono">-₹{pricing.discount}</span>
            </div>
          )}
        </div>
      </div>

      {/* Total & CTA */}
      <div className="pt-4 border-t border-[#300812]">
        <div className="flex items-baseline justify-between mb-4">
          <span className="text-xs uppercase tracking-wider text-[#77747A]">
            Total Payable
          </span>
          <div className="flex items-baseline gap-1">
            <span className="font-serif text-2xl font-bold text-gold-gradient">
              ₹{pricing.total}
            </span>
          </div>
        </div>

        <button
          disabled={!hasSeats}
          onClick={handleProceed}
          className={`w-full py-3.5 px-6 rounded-xl font-semibold uppercase tracking-[0.2em] text-xs transition-all flex items-center justify-center gap-2 group ${
            hasSeats
              ? 'bg-gradient-to-r from-[#D4AF37] via-[#E8D49A] to-[#D4AF37] text-[#0A0A0C] shadow-gold-glow hover:scale-[1.02] cursor-pointer'
              : 'bg-[#1F1E24] text-[#55525B] cursor-not-allowed border border-white/5'
          }`}
        >
          <span>Continue to Concessions</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>

        <div className="mt-3 flex items-center justify-center gap-1.5 text-[10px] text-[#77747A]">
          <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span>Encrypted Real-Time Seating Lock</span>
        </div>
      </div>
    </div>
  );
};
