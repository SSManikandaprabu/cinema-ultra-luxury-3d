import React, { useEffect, useRef, useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Crown, Armchair, Check, Volume2 } from 'lucide-react';
import { useBookingStore } from '../../store/useBookingStore';
import { Seat } from '../../types';

export const SeatMap2D: React.FC = () => {
  const { seats, selectedSeats, toggleSeat, selectedShowtime } = useBookingStore();
  const gridRef = useRef<HTMLDivElement>(null);
  const [hoveredSeat, setHoveredSeat] = useState<Seat | null>(null);

  // Dynamically group unique rows from back to front (e.g. K -> A, or D -> A)
  const allRows: string[] = useMemo(() => {
    const unique = Array.from(new Set(seats.map((s) => s.row)));
    return unique.sort().reverse();
  }, [seats]);

  const reclinerRows = useMemo(() => {
    return allRows.filter((r: string) => seats.some((s) => s.row === r && s.category === 'Recliner'));
  }, [allRows, seats]);

  const premiumRows = useMemo(() => {
    return allRows.filter((r: string) => seats.some((s) => s.row === r && s.category === 'Premium'));
  }, [allRows, seats]);

  const standardRows = useMemo(() => {
    return allRows.filter((r: string) => seats.some((s) => s.row === r && s.category === 'Standard'));
  }, [allRows, seats]);

  // Keyboard accessibility
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!gridRef.current?.contains(document.activeElement)) return;
      if (e.key === 'Enter' || e.key === ' ') {
        const activeSeatId = (document.activeElement as HTMLElement)?.dataset?.seatId;
        if (activeSeatId) {
          e.preventDefault();
          toggleSeat(activeSeatId);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [toggleSeat]);

  return (
    <div
      ref={gridRef}
      className="w-full glass-cinema-velvet rounded-3xl p-6 md:p-10 border border-[#D4AF37]/35 shadow-2xl flex flex-col items-center select-none relative overflow-hidden"
    >
      {/* Ambient background light bleed */}
      <div className="absolute top-0 w-3/4 h-36 bg-gradient-to-b from-[#D4AF37]/18 via-transparent to-transparent blur-3xl pointer-events-none" />

      {/* 1. Realistic Arched / Bent Curved 2D IMAX Screen */}
      <div className="w-full max-w-2xl mb-10 flex flex-col items-center relative">
        <div className="w-full relative flex items-center justify-center">
          {/* Left Speaker Tower */}
          <div className="hidden sm:flex flex-col items-center gap-1 text-[#77747A] mr-3">
            <Volume2 className="w-4 h-4 text-[#D4AF37]" />
            <span className="text-[8px] font-mono uppercase tracking-widest">L-CH</span>
          </div>

          {/* Arched Bent Screen SVG with Glowing Bevel and Projection Cone */}
          <div className="w-full max-w-xl relative">
            <svg
              viewBox="0 0 600 90"
              className="w-full h-auto drop-shadow-[0_0_25px_rgba(212,175,55,0.55)]"
            >
              <defs>
                {/* Metallic Silver-Gold Gradient */}
                <linearGradient id="screenGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#25232A" />
                  <stop offset="20%" stopColor="#D4AF37" />
                  <stop offset="50%" stopColor="#FFF8E7" />
                  <stop offset="80%" stopColor="#D4AF37" />
                  <stop offset="100%" stopColor="#25232A" />
                </linearGradient>

                {/* Soft Projector Light Cone downwards */}
                <linearGradient id="lightCone" x1="50%" y1="0%" x2="50%" y2="100%">
                  <stop offset="0%" stopColor="rgba(232, 212, 154, 0.22)" />
                  <stop offset="60%" stopColor="rgba(212, 175, 55, 0.05)" />
                  <stop offset="100%" stopColor="transparent" />
                </linearGradient>
              </defs>

              {/* Light shaft projection from curved screen down */}
              <path
                d="M 40 45 Q 300 5 560 45 L 590 90 L 10 90 Z"
                fill="url(#lightCone)"
                opacity="0.8"
              />

              {/* Main Bent Curved Screen Arc (Deep Concave IMAX Bend) */}
              <path
                d="M 30 50 Q 300 8 570 50"
                fill="none"
                stroke="url(#screenGrad)"
                strokeWidth="7"
                strokeLinecap="round"
              />

              {/* Inner Soft Glow Curve */}
              <path
                d="M 35 52 Q 300 12 565 52"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="1.8"
                opacity="0.9"
                strokeLinecap="round"
              />
            </svg>

            {/* Centered Curved Label */}
            <div className="absolute top-7 left-0 right-0 flex items-center justify-center pointer-events-none">
              <span className="text-[10px] md:text-xs font-mono font-bold tracking-[0.35em] uppercase text-[#E8D49A] drop-shadow-md bg-[#0A0A0C]/70 px-3 py-0.5 rounded-full border border-[#D4AF37]/40">
                {selectedShowtime ? `${selectedShowtime.screenName.toUpperCase()} • ${selectedShowtime.format}` : 'IMAX 70mm CURVED SCREEN'}
              </span>
            </div>
          </div>

          {/* Right Speaker Tower */}
          <div className="hidden sm:flex flex-col items-center gap-1 text-[#77747A] ml-3">
            <Volume2 className="w-4 h-4 text-[#D4AF37]" />
            <span className="text-[8px] font-mono uppercase tracking-widest">R-CH</span>
          </div>
        </div>

        <div className="mt-1 flex items-center gap-2 text-[10px] font-mono tracking-[0.25em] uppercase text-[#77747A]">
          <span>•</span>
          <span>CURVED PERSPECTIVE FOR 100% PERIPHERAL IMMERSION</span>
          <span>•</span>
        </div>
      </div>

      {/* 2. Interactive Seating Layout with Tier Groupings */}
      <div className="flex flex-col gap-5 w-full max-w-3xl overflow-x-auto pb-4">
        {/* RECLINER SECTION */}
        {reclinerRows.length > 0 && (
          <div className="space-y-2.5 bg-[#17151C]/40 p-4 rounded-2xl border border-[#D4AF37]/20">
            <div className="flex items-center justify-between text-[11px] font-mono uppercase text-[#E8D49A] mb-1 px-2">
              <span className="flex items-center gap-1.5 font-bold">
                <Crown className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Royal Velvet Recliner Suite (₹{seats.find(s => s.category === 'Recliner')?.price ?? 980})</span>
              </span>
              <span className="text-[10px] text-[#77747A]">Row {reclinerRows[reclinerRows.length - 1]} – {reclinerRows[0]}</span>
            </div>

            {reclinerRows.map((rowLetter: string) => {
              const rowSeats = seats.filter((s) => s.row === rowLetter);
              return (
                <div key={rowLetter} className="flex items-center justify-center gap-2 md:gap-3">
                  <span className="w-6 text-center font-serif font-bold text-xs text-[#D4AF37]">
                    {rowLetter}
                  </span>

                  <div className="flex items-center gap-1.5 sm:gap-2">
                    {rowSeats.map((seat, idx) => {
                      const isSelected = selectedSeats.some((s) => s.id === seat.id);
                      const isBooked = seat.status === 'booked';
                      const isAisleGap = idx > 0 && (seat.position3D[0] - rowSeats[idx - 1].position3D[0] > 1.6);

                      return (
                        <React.Fragment key={seat.id}>
                          {isAisleGap && (
                            <div className="w-4 sm:w-8 md:w-10 flex items-center justify-center">
                              <span className="h-6 w-[1px] bg-[#D4AF37]/25" />
                            </div>
                          )}
                          <motion.button
                            whileHover={!isBooked ? { scale: 1.15, y: -2 } : {}}
                            whileTap={!isBooked ? { scale: 0.94 } : {}}
                            data-seat-id={seat.id}
                            disabled={isBooked}
                            onClick={() => toggleSeat(seat.id)}
                            onMouseEnter={() => setHoveredSeat(seat)}
                            onMouseLeave={() => setHoveredSeat(null)}
                            className={`relative w-8 h-8 md:w-10 md:h-10 rounded-xl border font-mono text-xs font-semibold flex flex-col items-center justify-center transition-all ${
                              isBooked
                                ? 'bg-[#141318] border-[#222026] text-[#444249] cursor-not-allowed'
                                : isSelected
                                ? 'bg-gradient-to-tr from-[#D4AF37] to-[#E8D49A] border-white text-[#0A0A0C] font-bold shadow-gold-glow scale-105'
                                : 'bg-gradient-to-b from-[#5B0F1E] to-[#380913] border-[#A68A2D]/60 text-[#E8D49A] hover:border-[#D4AF37]'
                            }`}
                            aria-label={`Row ${seat.row} Seat ${seat.number}, ${seat.category}, ₹${seat.price}`}
                          >
                            {isSelected ? (
                              <Check className="w-4 h-4 stroke-[3]" />
                            ) : (
                              <span>{seat.number}</span>
                            )}
                            <span className="absolute -top-1 w-5 h-1 bg-[#D4AF37]/40 rounded-full" />
                          </motion.button>
                        </React.Fragment>
                      );
                    })}
                  </div>

                  <span className="w-6 text-center font-serif font-bold text-xs text-[#D4AF37]">
                    {rowLetter}
                  </span>
                </div>
              );
            })}
          </div>
        )}

        {/* PREMIUM SECTION */}
        {premiumRows.length > 0 && (
          <div className="space-y-2.5 bg-[#17151C]/20 p-4 rounded-2xl border border-white/5">
            <div className="flex items-center justify-between text-[11px] font-mono uppercase text-[#F5EFE6] mb-1 px-2">
              <span className="flex items-center gap-1.5 font-bold">
                <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Premium Club (₹{seats.find(s => s.category === 'Premium')?.price ?? 680})</span>
              </span>
              <span className="text-[10px] text-[#77747A]">Row {premiumRows[premiumRows.length - 1]} – {premiumRows[0]}</span>
            </div>

            {premiumRows.map((rowLetter: string) => {
              const rowSeats = seats.filter((s) => s.row === rowLetter);
              return (
                <div key={rowLetter} className="flex items-center justify-center gap-2 md:gap-3">
                  <span className="w-6 text-center font-serif font-bold text-xs text-[#B3B0B8]">
                    {rowLetter}
                  </span>

                  <div className="flex items-center gap-1.5 md:gap-2">
                    {rowSeats.map((seat, idx) => {
                      const isSelected = selectedSeats.some((s) => s.id === seat.id);
                      const isBooked = seat.status === 'booked';
                      const isAisleGap = idx > 0 && (seat.position3D[0] - rowSeats[idx - 1].position3D[0] > 1.6);

                      return (
                        <React.Fragment key={seat.id}>
                          {isAisleGap && (
                            <div className="w-4 sm:w-8 md:w-10 flex items-center justify-center">
                              <span className="h-6 w-[1px] bg-white/10" />
                            </div>
                          )}
                          <motion.button
                            whileHover={!isBooked ? { scale: 1.15, y: -2 } : {}}
                            whileTap={!isBooked ? { scale: 0.94 } : {}}
                            data-seat-id={seat.id}
                            disabled={isBooked}
                            onClick={() => toggleSeat(seat.id)}
                            onMouseEnter={() => setHoveredSeat(seat)}
                            onMouseLeave={() => setHoveredSeat(null)}
                            className={`w-7 h-7 md:w-9 md:h-9 rounded-lg border font-mono text-[11px] font-medium flex items-center justify-center transition-all ${
                              isBooked
                                ? 'bg-[#141318] border-[#222026] text-[#444249] cursor-not-allowed'
                                : isSelected
                                ? 'bg-gradient-to-tr from-[#D4AF37] to-[#E8D49A] border-white text-[#0A0A0C] font-bold shadow-gold-glow scale-105'
                                : 'bg-[#400B18] border-[#8C142B] text-[#F5EFE6] hover:border-[#D4AF37] hover:bg-[#5B0F1E]'
                            }`}
                            aria-label={`Row ${seat.row} Seat ${seat.number}, ${seat.category}, ₹${seat.price}`}
                          >
                            {isSelected ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : seat.number}
                          </motion.button>
                        </React.Fragment>
                      );
                    })}
                  </div>

                  <span className="w-6 text-center font-serif font-bold text-xs text-[#B3B0B8]">
                    {rowLetter}
                  </span>
                </div>
              );
            })}
          </div>
        )}

        {/* STANDARD SECTION */}
        {standardRows.length > 0 && (
          <div className="space-y-2.5 p-4 rounded-2xl border border-white/5">
            <div className="flex items-center justify-between text-[11px] font-mono uppercase text-[#77747A] mb-1 px-2">
              <span className="flex items-center gap-1.5 font-bold">
                <Armchair className="w-3.5 h-3.5 text-[#77747A]" />
                <span>Standard Orchestra (₹{seats.find(s => s.category === 'Standard')?.price ?? 450})</span>
              </span>
              <span className="text-[10px] text-[#77747A]">Row {standardRows[standardRows.length - 1]} – {standardRows[0]}</span>
            </div>

            {standardRows.map((rowLetter: string) => {
              const rowSeats = seats.filter((s) => s.row === rowLetter);
              return (
                <div key={rowLetter} className="flex items-center justify-center gap-2 md:gap-3">
                  <span className="w-6 text-center font-serif font-bold text-xs text-[#77747A]">
                    {rowLetter}
                  </span>

                  <div className="flex items-center gap-1.5 md:gap-2">
                    {rowSeats.map((seat, idx) => {
                      const isSelected = selectedSeats.some((s) => s.id === seat.id);
                      const isBooked = seat.status === 'booked';
                      const isAisleGap = idx > 0 && (seat.position3D[0] - rowSeats[idx - 1].position3D[0] > 1.6);

                      return (
                        <React.Fragment key={seat.id}>
                          {isAisleGap && (
                            <div className="w-4 sm:w-8 md:w-10 flex items-center justify-center">
                              <span className="h-6 w-[1px] bg-white/10" />
                            </div>
                          )}
                          <motion.button
                            whileHover={!isBooked ? { scale: 1.15, y: -2 } : {}}
                            whileTap={!isBooked ? { scale: 0.94 } : {}}
                            data-seat-id={seat.id}
                            disabled={isBooked}
                            onClick={() => toggleSeat(seat.id)}
                            onMouseEnter={() => setHoveredSeat(seat)}
                            onMouseLeave={() => setHoveredSeat(null)}
                            className={`w-7 h-7 md:w-9 md:h-9 rounded-md border font-mono text-[11px] font-medium flex items-center justify-center transition-all ${
                              isBooked
                                ? 'bg-[#141318] border-[#222026] text-[#444249] cursor-not-allowed'
                                : isSelected
                                ? 'bg-gradient-to-tr from-[#D4AF37] to-[#E8D49A] border-white text-[#0A0A0C] font-bold shadow-gold-glow scale-105'
                                : 'bg-[#300812] border-[#5B0F1E] text-[#B3B0B8] hover:border-[#D4AF37]'
                            }`}
                            aria-label={`Row ${seat.row} Seat ${seat.number}, ${seat.category}, ₹${seat.price}`}
                          >
                            {isSelected ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : seat.number}
                          </motion.button>
                        </React.Fragment>
                      );
                    })}
                  </div>

                  <span className="w-6 text-center font-serif font-bold text-xs text-[#77747A]">
                    {rowLetter}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* 3. Floating Hovered Seat HUD */}
      <div className="h-10 mt-4 flex items-center justify-center">
        {hoveredSeat ? (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="px-4 py-1.5 rounded-full glass-cinema-gold border border-[#D4AF37]/60 text-xs flex items-center gap-2 shadow-lg"
          >
            <span className="font-serif font-bold text-[#F5EFE6]">
              Row {hoveredSeat.row} • Seat {hoveredSeat.number}
            </span>
            <span className="text-[#D4AF37] font-mono">
              ₹{hoveredSeat.price} ({hoveredSeat.category})
            </span>
            <span className="text-[10px] text-[#A68A2D] uppercase font-mono">
              {hoveredSeat.status === 'booked' ? '• Reserved' : '• Click to Reserve'}
            </span>
          </motion.div>
        ) : (
          <span className="text-xs text-[#77747A] font-mono">
            Hover over any seat for details • Click to reserve
          </span>
        )}
      </div>

      {/* 4. Legend */}
      <div className="flex flex-wrap items-center justify-center gap-6 mt-6 pt-6 border-t border-[#300812] text-xs font-medium w-full">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-md border border-[#5B0F1E] bg-[#300812]" />
          <span className="text-[#B3B0B8]">Standard (₹450)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-md border border-[#8C142B] bg-[#400B18]" />
          <span className="text-[#B3B0B8]">Premium (₹680)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-md border border-[#A68A2D] bg-[#5B0F1E]" />
          <span className="text-[#E8D49A]">Royal Recliner (₹980)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-md border border-white bg-[#D4AF37] shadow-gold-glow" />
          <span className="text-[#D4AF37] font-semibold">Your Selection</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-md border border-[#222026] bg-[#141318]" />
          <span className="text-[#77747A]">Reserved</span>
        </div>
      </div>
    </div>
  );
};
