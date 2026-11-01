import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Star,
  Clock,
  Calendar,
  Play,
  Film,
  Sparkles,
  ArrowRight,
  ShieldAlert,
  Share2,
} from 'lucide-react';
import { MOCK_MOVIES } from '../../data/mockData';
import { ShowtimePicker } from '../../components/showtimes/ShowtimePicker';
import { useBookingStore } from '../../store/useBookingStore';

export const MovieDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const setSelectedMovie = useBookingStore((s) => s.setSelectedMovie);

  const movie = MOCK_MOVIES.find((m) => m.id === id) || MOCK_MOVIES[0];
  const [isPlayingTrailer, setIsPlayingTrailer] = useState(false);

  return (
    <div className="min-h-screen bg-[#0A0A0C] pb-24">
      {/* 1. Giant Cinematic Backdrop Hero */}
      <div className="relative w-full h-[65vh] min-h-[480px] max-h-[720px] overflow-hidden">
        <img
          src={movie.backdrop}
          alt={movie.title}
          className="w-full h-full object-cover object-center filter brightness-65 scale-105"
        />

        {/* Ambient Dark Velvet Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0C] via-[#0A0A0C]/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0C] via-transparent to-[#0A0A0C]/80" />

        {/* Floating Trailer Play Trigger Button */}
        <div className="absolute inset-0 flex items-center justify-center">
          <button
            onClick={() => setIsPlayingTrailer(true)}
            className="w-20 h-20 rounded-full bg-[#5B0F1E]/80 border-2 border-[#D4AF37] flex items-center justify-center shadow-gold-glow hover:scale-110 transition-transform group"
            title="Watch Cinematic Trailer"
          >
            <Play className="w-8 h-8 fill-[#E8D49A] text-[#E8D49A] ml-1 group-hover:scale-105 transition-transform" />
          </button>
        </div>
      </div>

      {/* 2. Main Details Dossier Overlay */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-36 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
          {/* Left Column: Physical Movie Poster */}
          <div className="lg:col-span-1">
            <div className="rounded-2xl overflow-hidden glass-cinema border-2 border-[#D4AF37]/40 shadow-2xl">
              <img
                src={movie.poster}
                alt={movie.title}
                className="w-full h-auto object-cover"
              />
            </div>
          </div>

          {/* Right Column: Title, Credits & Metadata */}
          <div className="lg:col-span-3 space-y-6">
            <div>
              {/* Formats Badges */}
              <div className="flex flex-wrap items-center gap-2 mb-3">
                {movie.availableFormats.map((fmt) => (
                  <span
                    key={fmt}
                    className="px-2.5 py-0.5 rounded text-[10px] font-mono uppercase bg-[#5B0F1E] border border-[#D4AF37]/50 text-[#E8D49A]"
                  >
                    {fmt}
                  </span>
                ))}
                <span className="px-2.5 py-0.5 rounded text-[10px] font-mono bg-[#17151C] border border-white/10 text-[#77747A]">
                  Age: {movie.ageRating}
                </span>
              </div>

              <h1 className="font-serif text-3xl sm:text-5xl font-black text-gold-gradient tracking-tight">
                {movie.title}
              </h1>

              {movie.tagline && (
                <p className="font-serif italic text-sm sm:text-base text-[#D4AF37] mt-1.5 font-light">
                  "{movie.tagline}"
                </p>
              )}

              {/* Rating & Stats Strip */}
              <div className="flex flex-wrap items-center gap-6 mt-4 text-xs font-medium text-[#B3B0B8]">
                <div className="flex items-center gap-1.5 text-[#E8D49A]">
                  <Star className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]" />
                  <span className="font-serif font-bold text-base text-[#F5EFE6]">
                    {movie.rating}
                  </span>
                  <span className="text-[10px] text-[#77747A]">({movie.votes} votes)</span>
                </div>

                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>{movie.duration}</span>
                </div>

                <div className="flex items-center gap-1.5">
                  <Film className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>{movie.language}</span>
                </div>

                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Released {movie.releaseDate}</span>
                </div>
              </div>
            </div>

            {/* Synopsis */}
            <div className="glass-cinema rounded-2xl p-6 border border-[#D4AF37]/25 shadow-xl">
              <h3 className="text-xs uppercase font-mono tracking-widest text-[#D4AF37] mb-2">
                Cinematic Dossier & Synopsis
              </h3>
              <p className="text-sm text-[#F5EFE6] leading-relaxed font-light">
                {movie.description}
              </p>

              {/* Cast & Director */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6 pt-6 border-t border-[#300812]">
                <div>
                  <span className="text-[10px] uppercase font-mono text-[#77747A] block">
                    Directed By
                  </span>
                  <span className="font-serif font-bold text-sm text-[#E8D49A]">
                    {movie.director}
                  </span>
                </div>

                <div>
                  <span className="text-[10px] uppercase font-mono text-[#77747A] block">
                    Lead Ensemble
                  </span>
                  <span className="font-medium text-xs text-[#F5EFE6]">
                    {movie.cast.join(', ')}
                  </span>
                </div>
              </div>
            </div>

            {/* Showtime Selection Section */}
            <div className="pt-6">
              <div className="mb-4">
                <span className="text-xs font-mono uppercase tracking-[0.3em] text-[#D4AF37]">
                  Instant Reservation
                </span>
                <h2 className="font-serif text-2xl font-bold text-[#F5EFE6]">
                  Select Showtime & Auditorium
                </h2>
              </div>
              <ShowtimePicker />
            </div>
          </div>
        </div>
      </div>

      {/* Trailer Modal */}
      {isPlayingTrailer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-xl p-4">
          <div className="w-full max-w-4xl glass-cinema rounded-2xl overflow-hidden border border-[#D4AF37]/40 p-2 relative">
            <button
              onClick={() => setIsPlayingTrailer(false)}
              className="absolute top-4 right-4 z-10 px-3 py-1 rounded-full bg-black/80 text-white text-xs border border-white/20 hover:border-[#D4AF37] cursor-pointer"
            >
              Close ✕
            </button>
            <div className="aspect-video w-full rounded-xl overflow-hidden bg-black flex items-center justify-center">
              {movie.trailerUrl?.endsWith('.mp4') || movie.trailerUrl?.startsWith('/video/') ? (
                <video
                  src={movie.trailerUrl}
                  controls
                  autoPlay
                  playsInline
                  className="w-full h-full object-contain"
                />
              ) : (
                <iframe
                  src={(() => {
                    const match = movie.trailerUrl?.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([\w-]{11})/);
                    return match ? `https://www.youtube-nocookie.com/embed/${match[1]}?autoplay=1&rel=0` : (movie.trailerUrl || '');
                  })()}
                  title={`${movie.title} Trailer`}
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
