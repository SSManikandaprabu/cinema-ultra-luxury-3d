import React, { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Ticket,
  Search,
  Calendar,
  Clock,
  Download,
  Eye,
  AlertTriangle,
  Film,
  Sparkles,
} from 'lucide-react';
import { useTicketStore } from '../../store/useTicketStore';
import { Booking } from '../../types';

export const MyTicketsPage: React.FC = () => {
  const navigate = useNavigate();
  const { tickets, cancelTicket } = useTicketStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'confirmed' | 'cancelled'>('all');

  const filteredTickets = useMemo(() => {
    return tickets.filter((t) => {
      if (statusFilter !== 'all' && t.status !== statusFilter) return false;

      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesRef = t.bookingRef.toLowerCase().includes(query);
        const matchesMovie = t.movie.title.toLowerCase().includes(query);
        const matchesCinema = t.cinema.name.toLowerCase().includes(query);
        if (!matchesRef && !matchesMovie && !matchesCinema) return false;
      }
      return true;
    });
  }, [tickets, statusFilter, searchQuery]);

  return (
    <div className="min-h-screen bg-[#0A0A0C] pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 mb-8 border-b border-[#300812] gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full glass-cinema-gold text-xs font-mono uppercase tracking-[0.3em] text-[#D4AF37] mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Patron Vault</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#F5EFE6]">
              My Reserved Tickets
            </h1>
            <p className="text-xs text-[#77747A] mt-1">
              Your sovereign film archives and upcoming luxury screening passes.
            </p>
          </div>

          <Link
            to="/movies"
            className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E8D49A] text-[#0A0A0C] text-xs font-bold uppercase tracking-wider hover:scale-105 transition-all shadow-gold-glow self-start md:self-auto"
          >
            + Reserve New Screening
          </Link>
        </div>

        {/* Search & Filter Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
          {/* Search */}
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-[#77747A] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search reference # or movie..."
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#17151C] border border-[#D4AF37]/25 text-xs text-[#F5EFE6] focus:outline-none focus:border-[#D4AF37]"
            />
          </div>

          {/* Status Tabs */}
          <div className="flex items-center gap-1 glass-cinema p-1 rounded-full border border-[#D4AF37]/30 self-stretch sm:self-auto justify-center">
            {(['all', 'confirmed', 'cancelled'] as const).map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium uppercase tracking-wider transition-all ${
                  statusFilter === status
                    ? 'bg-[#5B0F1E] border border-[#D4AF37]/50 text-[#E8D49A]'
                    : 'text-[#B3B0B8] hover:text-[#F5EFE6]'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        {/* Tickets Grid */}
        {filteredTickets.length === 0 ? (
          <div className="py-20 text-center glass-cinema rounded-2xl border border-dashed border-[#5B0F1E]/50">
            <Ticket className="w-12 h-12 text-[#77747A] mx-auto mb-3" />
            <h3 className="font-serif text-lg font-bold text-[#F5EFE6]">
              No Tickets Located
            </h3>
            <p className="text-xs text-[#77747A] mt-1">
              You haven't reserved any screenings under this filter yet.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredTickets.map((t) => {
              const isCancelled = t.status === 'cancelled';
              return (
                <motion.div
                  key={t.id}
                  layout
                  className={`rounded-2xl p-6 border transition-all flex flex-col justify-between ${
                    isCancelled
                      ? 'glass-cinema opacity-60 border-white/10'
                      : 'glass-cinema-velvet border-[#D4AF37]/40 shadow-xl hover:border-[#D4AF37]'
                  }`}
                >
                  <div>
                    {/* Top Status & Reference */}
                    <div className="flex items-center justify-between pb-3 border-b border-[#300812]">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-[#D4AF37]">
                          {t.bookingRef}
                        </span>
                        <span className="px-2 py-0.5 rounded text-[9px] font-mono bg-[#5B0F1E] border border-[#D4AF37]/30 text-[#E8D49A]">
                          {t.showtime.format}
                        </span>
                      </div>
                      <span
                        className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded ${
                          isCancelled
                            ? 'bg-red-950/60 text-red-400 border border-red-500/30'
                            : 'bg-emerald-950/60 text-emerald-400 border border-emerald-500/30'
                        }`}
                      >
                        {t.status}
                      </span>
                    </div>

                    {/* Movie and Theatre Info */}
                    <div className="py-4 flex gap-4 items-center">
                      <img
                        src={t.movie.poster}
                        alt={t.movie.title}
                        className="w-16 h-22 object-cover rounded-xl border border-[#D4AF37]/30 flex-shrink-0"
                      />
                      <div>
                        <h3 className="font-serif font-bold text-lg text-[#F5EFE6]">
                          {t.movie.title}
                        </h3>
                        <p className="text-xs text-[#D4AF37] mt-0.5 font-medium">
                          {t.cinema.name}
                        </p>
                        <p className="text-[11px] text-[#77747A] mt-0.5">
                          {t.screen.name}
                        </p>

                        <div className="flex items-center gap-3 text-[11px] font-mono text-[#B3B0B8] mt-2">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3 text-[#D4AF37]" />
                            {t.date}
                          </span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3 text-[#D4AF37]" />
                            {t.showtime.startTime}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Seats & Amount */}
                    <div className="pt-3 border-t border-[#300812] flex items-center justify-between text-xs">
                      <div>
                        <span className="text-[10px] uppercase font-mono text-[#77747A] block">
                          Reserved Seats
                        </span>
                        <span className="font-mono font-bold text-[#E8D49A]">
                          {t.seats.map((s) => s.id).join(', ')}
                        </span>
                      </div>

                      <div className="text-right">
                        <span className="text-[10px] uppercase font-mono text-[#77747A] block">
                          Total Amount
                        </span>
                        <span className="font-serif font-bold text-base text-gold-gradient">
                          ₹{t.pricing.total}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Actions Bar */}
                  <div className="mt-5 pt-4 border-t border-[#300812] flex items-center justify-between">
                    <button
                      onClick={() => navigate(`/ticket/${t.id}`, { state: { booking: t } })}
                      className="px-4 py-2 rounded-xl bg-[#5B0F1E] hover:bg-[#781428] border border-[#D4AF37]/40 text-[#E8D49A] text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>View Ticket</span>
                    </button>

                    {!isCancelled && (
                      <button
                        onClick={() => {
                          if (window.confirm('Are you sure you want to cancel this reservation?')) {
                            cancelTicket(t.id);
                          }
                        }}
                        className="text-xs text-red-400 hover:text-red-300 font-mono underline"
                      >
                        Cancel Reservation
                      </button>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
