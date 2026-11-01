import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Armchair, Sparkles, ArrowRight, Home } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-[#0A0A0C] flex flex-col items-center justify-center p-6 text-center overflow-hidden">
      {/* Overhead Spotlight Cone Effect */}
      <div className="absolute top-0 w-96 h-[60vh] bg-gradient-to-b from-[#D4AF37]/25 via-[#D4AF37]/5 to-transparent blur-3xl pointer-events-none transform -translate-y-12" />

      {/* Floating Single Illuminated Velvet Chair */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="relative mb-8"
      >
        {/* Chair glow puddle on floor */}
        <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-44 h-12 bg-[#D4AF37]/30 blur-xl rounded-full" />

        <div className="w-24 h-24 rounded-3xl bg-gradient-to-tr from-[#300812] to-[#5B0F1E] border-2 border-[#D4AF37] flex items-center justify-center shadow-gold-glow relative">
          <Armchair className="w-12 h-12 text-[#E8D49A]" />
          <div className="absolute top-2 right-2 w-2.5 h-2.5 rounded-full bg-[#D4AF37] animate-ping" />
        </div>
      </motion.div>

      {/* Cinematic 404 Typography */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="max-w-md mx-auto space-y-3"
      >
        <span className="text-xs font-mono uppercase tracking-[0.4em] text-[#D4AF37]">
          404 • Reel Not Found
        </span>

        <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#F5EFE6]">
          Looks like this story hasn't been written.
        </h1>

        <p className="text-xs sm:text-sm text-[#77747A] leading-relaxed">
          The page you're looking for is not showing in any of our sovereign auditoriums.
        </p>

        <div className="pt-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E8D49A] to-[#D4AF37] text-[#0A0A0C] text-xs font-bold uppercase tracking-[0.25em] shadow-gold-glow hover:scale-105 transition-all"
          >
            <Home className="w-4 h-4" />
            <span>Return to Cinema</span>
          </Link>
        </div>
      </motion.div>
    </div>
  );
};
