import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  ArrowRight,
  Play,
  Film,
  Star,
  Clock,
  Calendar,
  Crown,
  Award,
  ChevronRight,
} from 'lucide-react';
import { MovieCarousel } from '../../components/movies/MovieCarousel';
import { MOCK_MOVIES } from '../../data/mockData';
import { useBookingStore } from '../../store/useBookingStore';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const setSelectedMovie = useBookingStore((s) => s.setSelectedMovie);

  // Active featured hero movie
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const featuredMovie = MOCK_MOVIES[featuredIndex];
  const [isTrailerOpen, setIsTrailerOpen] = useState(false);

  const handleBookFeatured = () => {
    setSelectedMovie(featuredMovie);
    navigate('/seat-selection');
  };

  const nowShowingMovies = MOCK_MOVIES.filter((m) => !m.comingSoon);
  const comingSoonMovies = MOCK_MOVIES.filter((m) => m.comingSoon);

  return (
    <div className="relative min-h-screen bg-[#0A0A0C]">
      {/* 1. Ultra-Cinematic Featured Blockbuster Hero */}
      <section className="relative w-full h-[90vh] min-h-[640px] max-h-[920px] flex items-end justify-start overflow-hidden">
        {/* Dynamic Film Backdrop Image with Crossfade */}
        <AnimatePresence mode="wait">
          <motion.div
            key={featuredMovie.id}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            className="absolute inset-0"
          >
            <img
              src={featuredMovie.backdrop}
              alt={featuredMovie.title}
              className="w-full h-full object-cover object-center filter brightness-65 contrast-110"
            />
          </motion.div>
        </AnimatePresence>

        {/* Cinematic Vignette & Ambient Velvet Gradient Bleeds */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0C] via-[#0A0A0C]/50 to-[#0A0A0C]/30 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0C] via-[#0A0A0C]/75 to-transparent pointer-events-none" />

        {/* Main Hero Copy & Actions */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 w-full flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl space-y-4">
            {/* Format & Rating Badges */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-[#5B0F1E] border border-[#D4AF37]/50 text-[#E8D49A] text-xs font-mono uppercase font-bold tracking-wider flex items-center gap-1 shadow-gold-glow">
                <Crown className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>IMAX Dual Laser 70mm</span>
              </span>
              <div className="px-3 py-1 rounded-full glass-cinema flex items-center gap-1.5 text-xs">
                <Star className="w-3.5 h-3.5 fill-[#D4AF37] text-[#D4AF37]" />
                <span className="font-serif font-bold text-[#F5EFE6]">
                  {featuredMovie.rating}
                </span>
                <span className="text-[10px] text-[#77747A]">
                  ({featuredMovie.votes} reviews)
                </span>
              </div>
              <span className="text-xs text-[#B3B0B8] font-mono">
                {featuredMovie.duration} • {featuredMovie.genre.join(', ')}
              </span>
            </div>

            {/* Title */}
            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-black text-[#F5EFE6] tracking-tight leading-none uppercase">
              {featuredMovie.title}
            </h1>

            {/* Tagline / Synopsis */}
            <p className="text-sm sm:text-base text-[#D2CED6] font-light leading-relaxed max-w-xl">
              {featuredMovie.description}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={handleBookFeatured}
                className="px-8 py-4 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E8D49A] to-[#D4AF37] text-[#0A0A0C] font-bold text-xs uppercase tracking-[0.25em] shadow-gold-glow hover:scale-105 transition-transform flex items-center gap-3 cursor-pointer"
              >
                <span>Select Seats</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => setIsTrailerOpen(true)}
                className="px-7 py-4 rounded-full glass-cinema hover:border-[#D4AF37] text-[#F5EFE6] hover:text-[#E8D49A] text-xs font-semibold uppercase tracking-[0.2em] transition-all flex items-center gap-2.5 cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current text-[#D4AF37]" />
                <span>Watch Trailer</span>
              </button>
            </div>
          </div>

          {/* Film Reel Switcher Thumbnails on the Right */}
          <div className="hidden lg:flex flex-col gap-2.5">
            <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#77747A]">
              Featured Reel:
            </span>
            <div className="flex gap-2.5">
              {MOCK_MOVIES.slice(0, 4).map((m, idx) => (
                <button
                  key={m.id}
                  onClick={() => setFeaturedIndex(idx)}
                  className={`relative w-20 h-28 rounded-xl overflow-hidden border-2 transition-all ${
                    featuredIndex === idx
                      ? 'border-[#D4AF37] scale-105 shadow-gold-glow'
                      : 'border-white/10 opacity-60 hover:opacity-100 hover:border-white/30'
                  }`}
                >
                  <img
                    src={m.poster}
                    alt={m.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <span className="absolute bottom-1.5 left-1.5 right-1.5 text-[9px] font-serif font-bold text-white truncate text-left">
                    {m.title}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Now Showing Feature Carousel */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <MovieCarousel
          title="Now Showing in Sovereign IMAX"
          subtitle="Featured Screenings"
          movies={nowShowingMovies}
        />
      </section>

      {/* 3. The Sovereign Experience Pillars */}
      <section className="py-20 relative bg-[#111014]/60 border-y border-[#300812]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-mono uppercase tracking-[0.3em] text-[#D4AF37]">
              Uncompromising Standards
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#F5EFE6] mt-2">
              The Architecture of Luxury
            </h2>
            <p className="text-xs sm:text-sm text-[#77747A] mt-3">
              Crafted for discerning cinephiles who demand perfection in every photon and acoustic decibel.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass-cinema rounded-2xl p-8 border border-[#D4AF37]/20 hover:border-[#D4AF37]/60 transition-all group">
              <div className="w-12 h-12 rounded-xl bg-[#5B0F1E] border border-[#D4AF37]/40 flex items-center justify-center text-[#E8D49A] mb-6 group-hover:scale-110 transition-transform shadow-md">
                <Crown className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl font-bold text-[#F5EFE6] mb-3">
                Velvet Recliner Suites
              </h3>
              <p className="text-xs text-[#B3B0B8] leading-relaxed">
                Hand-stitched Tuscan leather and burgundy velvet ergonomic recliners with private side tables, wireless charging, and personal blankets.
              </p>
            </div>

            <div className="glass-cinema rounded-2xl p-8 border border-[#D4AF37]/20 hover:border-[#D4AF37]/60 transition-all group">
              <div className="w-12 h-12 rounded-xl bg-[#5B0F1E] border border-[#D4AF37]/40 flex items-center justify-center text-[#E8D49A] mb-6 group-hover:scale-110 transition-transform shadow-md">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl font-bold text-[#F5EFE6] mb-3">
                IMAX with Laser & 12-Channel
              </h3>
              <p className="text-xs text-[#B3B0B8] leading-relaxed">
                Dual 4K laser projection delivering unmatched dynamic range, paired with ceiling-mounted surround speakers tuned by master acoustic engineers.
              </p>
            </div>

            <div className="glass-cinema rounded-2xl p-8 border border-[#D4AF37]/20 hover:border-[#D4AF37]/60 transition-all group">
              <div className="w-12 h-12 rounded-xl bg-[#5B0F1E] border border-[#D4AF37]/40 flex items-center justify-center text-[#E8D49A] mb-6 group-hover:scale-110 transition-transform shadow-md">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl font-bold text-[#F5EFE6] mb-3">
                In-Seat Sommelier & Dining
              </h3>
              <p className="text-xs text-[#B3B0B8] leading-relaxed">
                Order black truffle popcorn, paneer tikka puffs, and makhani nachos delivered directly to your seat via silent butler service.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Coming Soon Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <MovieCarousel
          title="Awaiting the Silver Screen"
          subtitle="Coming Soon"
          movies={comingSoonMovies}
        />
      </section>

      {/* 5. Promotional Privilege Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="rounded-3xl p-8 md:p-12 glass-cinema-velvet border-2 border-[#D4AF37]/40 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl">
          <div className="max-w-xl">
            <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#D4AF37]">
              Patron Membership Privilege
            </span>
            <h3 className="font-serif text-2xl md:text-3xl font-black text-[#F5EFE6] mt-2">
              Join the Sovereign Circle
            </h3>
            <p className="text-xs text-[#B3B0B8] mt-2 leading-relaxed">
              Use code <strong className="text-[#E8D49A] font-mono">VELVETVIP</strong> for 20% off on all Recliner Suite reservations this month.
            </p>
          </div>

          <Link
            to="/seat-selection"
            className="px-6 py-3.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E8D49A] text-[#0A0A0C] font-semibold text-xs uppercase tracking-widest hover:scale-105 transition-transform flex-shrink-0 shadow-gold-glow"
          >
            Claim Privilege
          </Link>
        </div>
      </section>

      {/* Trailer Modal */}
      {isTrailerOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-xl p-4">
          <div className="w-full max-w-4xl glass-cinema rounded-2xl overflow-hidden border border-[#D4AF37]/40 p-2 relative">
            <button
              onClick={() => setIsTrailerOpen(false)}
              className="absolute top-4 right-4 z-10 px-3 py-1 rounded-full bg-black/80 text-white text-xs border border-white/20 hover:border-[#D4AF37] cursor-pointer"
            >
              Close ✕
            </button>
            <div className="aspect-video w-full rounded-xl overflow-hidden bg-black flex items-center justify-center">
              {featuredMovie.trailerUrl?.endsWith('.mp4') || featuredMovie.trailerUrl?.startsWith('/video/') ? (
                <video
                  src={featuredMovie.trailerUrl}
                  controls
                  autoPlay
                  playsInline
                  className="w-full h-full object-contain"
                />
              ) : (
                <iframe
                  src={(() => {
                    const match = featuredMovie.trailerUrl?.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([\w-]{11})/);
                    return match ? `https://www.youtube-nocookie.com/embed/${match[1]}?autoplay=1&rel=0` : (featuredMovie.trailerUrl || '');
                  })()}
                  title={`${featuredMovie.title} Trailer`}
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
