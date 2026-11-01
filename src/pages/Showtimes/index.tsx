import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Sparkles } from 'lucide-react';
import { ShowtimePicker } from '../../components/showtimes/ShowtimePicker';
import { MOCK_MOVIES } from '../../data/mockData';
import { useBookingStore } from '../../store/useBookingStore';

export const ShowtimesPage: React.FC = () => {
  const { selectedMovie, setSelectedMovie } = useBookingStore();

  return (
    <div className="min-h-screen bg-[#0A0A0C] pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full glass-cinema-gold text-xs font-mono uppercase tracking-[0.3em] text-[#D4AF37] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Schedule Registry</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-black text-gold-gradient tracking-tight">
            Daily Screenings & Showtimes
          </h1>
          <p className="text-xs sm:text-sm text-[#77747A] mt-2">
            Explore daily timeslots across all three CINÉMA sovereign palaces.
          </p>
        </div>

        {/* Film Quick Switcher */}
        <div className="mb-10">
          <div className="text-xs font-mono uppercase text-[#D4AF37] mb-3">
            Currently Selected Feature Film:
          </div>
          <div className="flex items-center gap-3 overflow-x-auto pb-3 scrollbar-none">
            {MOCK_MOVIES.filter((m) => !m.comingSoon).map((movie) => {
              const isSelected = selectedMovie?.id === movie.id;
              return (
                <button
                  key={movie.id}
                  onClick={() => setSelectedMovie(movie)}
                  className={`flex-shrink-0 px-4 py-2.5 rounded-xl border text-xs font-serif font-bold transition-all flex items-center gap-2 ${
                    isSelected
                      ? 'bg-gradient-to-r from-[#5B0F1E] to-[#300812] border-[#D4AF37] text-[#E8D49A] shadow-gold-glow'
                      : 'glass-cinema border-[#D4AF37]/20 text-[#B3B0B8] hover:border-[#D4AF37]/50 hover:text-[#F5EFE6]'
                  }`}
                >
                  <img
                    src={movie.poster}
                    alt={movie.title}
                    className="w-5 h-7 object-cover rounded"
                  />
                  <span>{movie.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Master Showtime Picker */}
        <div className="glass-cinema rounded-3xl p-6 md:p-8 border border-[#D4AF37]/35 shadow-2xl">
          <ShowtimePicker />
        </div>
      </div>
    </div>
  );
};
