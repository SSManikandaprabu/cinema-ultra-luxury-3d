import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoadingScreenProps {
  onComplete?: () => void;
  minDuration?: number; // default 1400ms for cinematic feel
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({
  onComplete,
  minDuration = 1400,
}) => {
  const [progress, setProgress] = useState(12);
  const [countdown, setCountdown] = useState(3);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    const startTime = Date.now();
    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(100, Math.round((elapsed / minDuration) * 100));
      setProgress(pct);

      if (pct > 70) {
        setCountdown(1);
      } else if (pct > 35) {
        setCountdown(2);
      }

      if (pct >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setIsFinished(true);
          onComplete?.();
        }, 300);
      }
    }, 40);

    return () => clearInterval(interval);
  }, [minDuration, onComplete]);

  return (
    <AnimatePresence>
      {!isFinished && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8, ease: 'easeInOut' } }}
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#0A0A0C] film-grain select-none"
        >
          {/* Subtle vignette glow */}
          <div className="absolute inset-0 bg-radial-gradient pointer-events-none opacity-40 bg-[radial-gradient(circle_at_center,rgba(91,15,30,0.3)_0%,transparent_70%)]" />

          {/* Film Leader Countdown Circle */}
          <div className="relative flex items-center justify-center mb-8">
            {/* Spinning crosshair ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 2, ease: 'linear' }}
              className="w-36 h-36 rounded-full border border-[#D4AF37]/30 flex items-center justify-center relative"
            >
              <div className="absolute top-0 bottom-0 w-[1px] bg-[#D4AF37]/20" />
              <div className="absolute left-0 right-0 h-[1px] bg-[#D4AF37]/20" />
            </motion.div>

            {/* Inner countdown number */}
            <div className="absolute font-serif text-5xl font-bold text-gold-gradient tracking-widest">
              {countdown}
            </div>
          </div>

          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-center mb-6"
          >
            <h1 className="font-serif text-3xl md:text-4xl font-extrabold tracking-[0.35em] text-gold-gradient uppercase">
              CINÉMA
            </h1>
            <p className="text-xs uppercase tracking-[0.4em] text-[#77747A] mt-2">
              The Sovereign Sanctuary of Film
            </p>
          </motion.div>

          {/* Progress Bar Container */}
          <div className="w-64 max-w-[80vw] h-[2px] bg-[#17151C] relative overflow-hidden rounded-full mb-3 border border-[#D4AF37]/20">
            <motion.div
              style={{ width: `${progress}%` }}
              className="h-full bg-gradient-to-r from-[#D4AF37] via-[#E8D49A] to-[#D4AF37] shadow-[0_0_12px_#D4AF37]"
            />
          </div>

          <div className="flex justify-between w-64 max-w-[80vw] text-[10px] tracking-widest text-[#77747A] uppercase font-mono">
            <span>CALIBRATING OPTICS</span>
            <span className="text-[#D4AF37]">{progress}%</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
