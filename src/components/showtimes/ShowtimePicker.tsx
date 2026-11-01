import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { format, addDays } from 'date-fns';
import { motion } from 'framer-motion';
import {
  Calendar as CalendarIcon,
  Clock,
  Sparkles,
  MapPin,
  CheckCircle2,
  Tv,
} from 'lucide-react';
import { useBookingStore } from '../../store/useBookingStore';
import { MOCK_CINEMAS, getShowtimesForMovieAndDate } from '../../data/mockData';
import { Showtime, MovieFormat } from '../../types';

export const ShowtimePicker: React.FC = () => {
  const navigate = useNavigate();
  const {
    selectedMovie,
    selectedCinema,
    selectedDate,
    selectedShowtime,
    setSelectedCinema,
    setSelectedDate,
    setSelectedShowtime,
  } = useBookingStore();

  // Next 7 days starting from today
  const calendarDates = useMemo(() => {
    const today = new Date();
    return Array.from({ length: 8 }).map((_, i) => {
      const d = addDays(today, i);
      return {
        dateStr: format(d, 'yyyy-MM-dd'),
        dayName: i === 0 ? 'Today' : format(d, 'EEE'),
        dayNum: format(d, 'd'),
        monthName: format(d, 'MMM'),
      };
    });
  }, []);

  const currentShowtimes = useMemo(() => {
    if (!selectedMovie) return [];
    return getShowtimesForMovieAndDate(selectedMovie.id, selectedCinema.id, selectedDate);
  }, [selectedMovie, selectedCinema.id, selectedDate]);

  const handleSelectShowtime = (st: Showtime) => {
    setSelectedShowtime(st);
    navigate('/seat-selection');
  };

  return (
    <div className="space-y-8">
      {/* 1. Date Strip */}
      <div>
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#D4AF37] mb-3">
          <CalendarIcon className="w-4 h-4" />
          <span>Select Date</span>
        </div>

        <div className="flex items-center gap-2.5 overflow-x-auto pb-2 scrollbar-none">
          {calendarDates.map((item) => {
            const isSelected = selectedDate === item.dateStr;
            return (
              <button
                key={item.dateStr}
                onClick={() => setSelectedDate(item.dateStr)}
                className={`flex-shrink-0 px-4 py-3 rounded-2xl border text-center transition-all flex flex-col items-center min-w-[76px] ${
                  isSelected
                    ? 'bg-gradient-to-b from-[#5B0F1E] to-[#300812] border-[#D4AF37] shadow-gold-glow text-[#E8D49A]'
                    : 'glass-cinema border-[#D4AF37]/20 text-[#B3B0B8] hover:border-[#D4AF37]/50 hover:text-[#F5EFE6]'
                }`}
              >
                <span className="text-[10px] font-mono uppercase tracking-wider">
                  {item.dayName}
                </span>
                <span className="font-serif text-xl font-bold my-0.5 text-[#F5EFE6]">
                  {item.dayNum}
                </span>
                <span className="text-[9px] uppercase tracking-wider text-[#77747A]">
                  {item.monthName}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Cinema Location Selector Tabs */}
      <div>
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#D4AF37] mb-3">
          <MapPin className="w-4 h-4" />
          <span>Select Grand Cinema</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {MOCK_CINEMAS.map((cinema) => {
            const isSelected = selectedCinema.id === cinema.id;
            return (
              <div
                key={cinema.id}
                onClick={() => setSelectedCinema(cinema)}
                className={`p-4 rounded-2xl border cursor-pointer transition-all flex flex-col justify-between ${
                  isSelected
                    ? 'glass-cinema-velvet border-[#D4AF37] shadow-gold-glow'
                    : 'glass-cinema border-[#D4AF37]/20 hover:border-[#D4AF37]/50'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <h4 className="font-serif font-bold text-sm text-[#F5EFE6]">
                      {cinema.name}
                    </h4>
                    {isSelected && (
                      <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
                    )}
                  </div>
                  <p className="text-[11px] text-[#77747A] mt-1 line-clamp-1">
                    {cinema.address}
                  </p>
                </div>

                <div className="mt-3 pt-3 border-t border-[#300812] flex items-center justify-between text-[10px] font-mono text-[#D4AF37]">
                  <span>{cinema.distance}</span>
                  <span>{cinema.screens.length} Auditoriums</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. Showtime Chips by Screens */}
      <div>
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#D4AF37] mb-3">
          <Clock className="w-4 h-4" />
          <span>Available Showtimes & Formats</span>
        </div>

        <div className="space-y-4">
          {selectedCinema.screens.map((screen) => {
            return (
              <div
                key={screen.id}
                className="glass-cinema rounded-2xl p-5 border border-[#D4AF37]/30 shadow-xl"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-[#300812] gap-2">
                  <div className="flex items-center gap-2.5">
                    <Tv className="w-4 h-4 text-[#D4AF37]" />
                    <span className="font-serif font-bold text-sm text-[#F5EFE6]">
                      {screen.name}
                    </span>
                    <span className="px-2 py-0.5 rounded text-[9px] font-mono bg-[#5B0F1E] border border-[#D4AF37]/40 text-[#E8D49A]">
                      {screen.format}
                    </span>
                  </div>
                  <span className="text-[11px] text-[#77747A] font-mono">
                    Capacity: {screen.totalSeats} Luxury Recliners
                  </span>
                </div>

                {/* Showtime Slots */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
                  {currentShowtimes.map((st) => {
                    const isSelected = selectedShowtime?.id === st.id;
                    return (
                      <motion.button
                        key={st.id}
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleSelectShowtime(st)}
                        className={`p-3 rounded-xl border text-left transition-all flex flex-col justify-between ${
                          isSelected
                            ? 'bg-gradient-to-r from-[#D4AF37] to-[#E8D49A] text-[#0A0A0C] font-semibold border-white shadow-gold-glow'
                            : 'glass-cinema border-[#D4AF37]/30 hover:border-[#D4AF37] text-[#F5EFE6]'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-serif text-sm font-bold">
                            {st.startTime}
                          </span>
                          <span
                            className={`text-[9px] font-mono uppercase px-1.5 py-0.5 rounded ${
                              isSelected
                                ? 'bg-black/20 text-[#0A0A0C]'
                                : 'bg-[#300812] text-[#D4AF37]'
                            }`}
                          >
                            {st.period}
                          </span>
                        </div>

                        <div className="mt-2 flex items-center justify-between text-[11px] font-mono">
                          <span className={isSelected ? 'text-[#0A0A0C]' : 'text-[#D4AF37]'}>
                            ₹{st.basePrice}
                          </span>
                          <span
                            className={`text-[9px] ${
                              isSelected ? 'text-[#0A0A0C]/80' : 'text-emerald-400'
                            }`}
                          >
                            {st.availableSeatsCount} seats left
                          </span>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
