import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Layers,
  Sparkles,
  ArrowLeft,
  RotateCcw,
  Info,
  Eye,
} from 'lucide-react';
import { useBookingStore } from '../../store/useBookingStore';
import { SeatSelectionScene } from '../../scenes/SeatSelectionScene/SeatSelectionScene';
import { SeatMap2D } from '../../components/seats/SeatMap2D';
import { BookingSummaryPanel } from '../../components/seats/BookingSummaryPanel';
import { ErrorBoundary } from '../../components/common/ErrorBoundary';

export const SeatSelectionPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    selectedMovie,
    selectedCinema,
    selectedShowtime,
    selectedDate,
    selectedSeats,
    seats,
    loadAuditorium,
    clearSeats,
    is3DSeatView,
    setIs3DSeatView,
  } = useBookingStore();

  // Ensure seats are generated if not present
  useEffect(() => {
    if (!seats || seats.length === 0) {
      loadAuditorium(selectedShowtime?.screenId || selectedCinema.screens[0].id);
    }
  }, [seats, loadAuditorium, selectedShowtime, selectedCinema]);

  return (
    <div className="min-h-screen bg-[#0A0A0C] pt-24 pb-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back and Header Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 mb-6 border-b border-[#300812] gap-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate(-1)}
              className="p-2.5 rounded-full glass-cinema hover:border-[#D4AF37] text-[#B3B0B8] hover:text-[#E8D49A] transition-colors"
              title="Return to film catalogue"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded text-[9px] font-mono uppercase bg-[#5B0F1E] border border-[#D4AF37]/50 text-[#E8D49A]">
                  {selectedShowtime?.format || 'IMAX'}
                </span>
                <span className="text-xs text-[#D4AF37] font-medium">
                  {selectedCinema.name}
                </span>
              </div>
              <h1 className="font-serif text-2xl md:text-3xl font-extrabold text-[#F5EFE6] mt-0.5">
                {selectedMovie?.title || 'Auditorium Seat Selection'}
              </h1>
              <div className="text-xs font-mono text-[#77747A] mt-0.5">
                {selectedDate} • {selectedShowtime?.startTime} • {selectedShowtime?.screenName}
              </div>
            </div>
          </div>

          {/* 3D vs 2D Switcher Pill & Clear button */}
          <div className="flex items-center gap-3">
            {selectedSeats.length > 0 && (
              <button
                onClick={clearSeats}
                className="px-3.5 py-1.5 rounded-full glass-cinema text-xs text-[#B3B0B8] hover:text-red-400 border border-white/10 hover:border-red-400/40 transition-colors flex items-center gap-1.5"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Clear ({selectedSeats.length})</span>
              </button>
            )}

            <div className="glass-cinema p-1 rounded-full border border-[#D4AF37]/30 flex items-center gap-1">
              <button
                onClick={() => setIs3DSeatView(true)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                  is3DSeatView
                    ? 'bg-gradient-to-r from-[#D4AF37] to-[#E8D49A] text-[#0A0A0C] shadow-gold-glow'
                    : 'text-[#B3B0B8] hover:text-[#F5EFE6]'
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                <span>3D 360° Theatre</span>
              </button>
              <button
                onClick={() => setIs3DSeatView(false)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                  !is3DSeatView
                    ? 'bg-gradient-to-r from-[#D4AF37] to-[#E8D49A] text-[#0A0A0C] shadow-gold-glow'
                    : 'text-[#B3B0B8] hover:text-[#F5EFE6]'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>2D Curved Map</span>
              </button>
            </div>
          </div>
        </div>

        {/* Main Seat Map & Floating Booking Summary Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Seat Map View (3D or 2D) */}
          <div className="lg:col-span-2 space-y-4">
            <ErrorBoundary fallback={<SeatMap2D />}>
              {is3DSeatView ? <SeatSelectionScene /> : <SeatMap2D />}
            </ErrorBoundary>

            {/* Instructions note */}
            <div className="p-3 rounded-xl glass-cinema border border-[#D4AF37]/20 flex items-center gap-2 text-xs text-[#77747A]">
              <Info className="w-4 h-4 text-[#D4AF37] flex-shrink-0" />
              <span>
                Maximum 8 seats per reservation. Booked seats are locked in real-time. You can toggle between 3D Theatre and 2D Map anytime.
              </span>
            </div>
          </div>

          {/* Right Column: Live Booking Summary Dossier */}
          <div className="lg:col-span-1">
            <BookingSummaryPanel />
          </div>
        </div>
      </div>
    </div>
  );
};
