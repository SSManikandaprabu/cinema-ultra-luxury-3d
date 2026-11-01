import React, { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Clock, Sparkles, Film, ArrowRight } from 'lucide-react';
import { Movie } from '../../types';
import { useBookingStore } from '../../store/useBookingStore';

interface MovieCardProps {
  movie: Movie;
}

export const MovieCard: React.FC<MovieCardProps> = ({ movie }) => {
  const navigate = useNavigate();
  const setSelectedMovie = useBookingStore((s) => s.setSelectedMovie);

  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // 3D Tilt calculation on mouse move
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotX = ((y - centerY) / centerY) * -12; // tilt degrees
    const rotY = ((x - centerX) / centerX) * 12;

    setRotateX(rotX);
    setRotateY(rotY);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotateX(0);
    setRotateY(0);
  };

  const handleBookNow = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setSelectedMovie(movie);
    navigate(`/seat-selection`);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      animate={{
        rotateX,
        rotateY,
        scale: isHovered ? 1.03 : 1,
      }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      style={{ transformStyle: 'preserve-3d' }}
      className="relative rounded-2xl overflow-hidden glass-cinema border border-[#D4AF37]/25 hover:border-[#D4AF37] transition-colors shadow-2xl group cursor-pointer flex flex-col justify-between"
      onClick={() => navigate(`/movies/${movie.id}`)}
    >
      {/* Poster Image Container */}
      <div className="relative aspect-[2/3] overflow-hidden bg-[#17151C]">
        <img
          src={movie.poster}
          alt={movie.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
          loading="lazy"
        />

        {/* Ambient Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0C] via-[#0A0A0C]/30 to-transparent" />

        {/* Rating Badge */}
        <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full glass-cinema-velvet border border-[#D4AF37]/40 flex items-center gap-1.5 shadow-lg">
          <Star className="w-3.5 h-3.5 fill-[#D4AF37] text-[#D4AF37]" />
          <span className="font-mono text-xs font-bold text-[#E8D49A]">
            {movie.rating}
          </span>
        </div>

        {/* Format Badge */}
        <div className="absolute top-3 right-3 flex flex-col gap-1">
          {movie.availableFormats.slice(0, 2).map((fmt) => (
            <span
              key={fmt}
              className="px-2 py-0.5 rounded text-[9px] font-mono uppercase bg-[#0A0A0C]/80 border border-[#D4AF37]/50 text-[#E8D49A] backdrop-blur-md shadow-sm"
            >
              {fmt}
            </span>
          ))}
        </div>

        {/* Hover Quick Actions */}
        <div className="absolute inset-0 bg-[#0A0A0C]/70 backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
          <p className="text-xs text-[#E8D49A] line-clamp-3 leading-relaxed mb-4">
            {movie.description}
          </p>

          <button
            onClick={handleBookNow}
            className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#E8D49A] text-[#0A0A0C] text-xs font-bold uppercase tracking-[0.2em] shadow-gold-glow hover:scale-102 transition-transform flex items-center justify-center gap-2"
          >
            <span>Reserve Seats</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Card Info Footer */}
      <div className="p-4 flex flex-col justify-between flex-1">
        <div>
          <div className="flex items-center gap-2 text-[10px] uppercase font-mono text-[#77747A] tracking-wider">
            <span>{movie.genre.slice(0, 2).join(' • ')}</span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3 text-[#D4AF37]" />
              {movie.duration}
            </span>
          </div>

          <h3 className="font-serif text-base font-bold text-[#F5EFE6] mt-1.5 leading-snug group-hover:text-gold-gradient transition-colors line-clamp-1">
            {movie.title}
          </h3>
        </div>

        <div className="mt-3 pt-3 border-t border-[#300812] flex items-center justify-between text-xs">
          <span className="text-[11px] text-[#B3B0B8]">
            {movie.language}
          </span>
          <span className="text-[10px] font-mono text-[#D4AF37] uppercase">
            {movie.director}
          </span>
        </div>
      </div>
    </motion.div>
  );
};
