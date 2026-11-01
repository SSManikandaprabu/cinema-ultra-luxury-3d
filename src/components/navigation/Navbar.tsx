import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Film,
  MapPin,
  Ticket,
  Menu,
  X,
  Sparkles,
  ChevronDown,
  User,
} from 'lucide-react';
import { useBookingStore } from '../../store/useBookingStore';
import { useTicketStore } from '../../store/useTicketStore';
import { MOCK_CINEMAS } from '../../data/mockData';

export const Navbar: React.FC = () => {
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [locationDropdownOpen, setLocationDropdownOpen] = useState(false);

  const { selectedCinema, setSelectedCinema, selectedSeats } = useBookingStore();
  const { tickets } = useTicketStore();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Movies', path: '/movies' },
    { name: 'Showtimes', path: '/showtimes' },
    { name: 'Seats', path: '/seat-selection' },
    { name: 'Offers', path: '/offers' },
    { name: 'Experiences', path: '/experiences' },
    { name: 'My Tickets', path: '/my-tickets', count: tickets.length },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'glass-cinema py-3.5 shadow-2xl border-b border-[#D4AF37]/20 backdrop-blur-xl'
            : 'bg-gradient-to-b from-[#0A0A0C]/90 via-[#0A0A0C]/40 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2.5 group focus:outline-none focus:ring-1 focus:ring-[#D4AF37] rounded-sm"
          >
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#300812] to-[#5B0F1E] border border-[#D4AF37]/50 flex items-center justify-center shadow-[0_0_15px_rgba(212,175,55,0.3)] group-hover:scale-105 transition-transform">
              <Film className="w-4 h-4 text-[#E8D49A]" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-2xl font-black tracking-[0.25em] text-gold-gradient uppercase leading-none">
                CINÉMA
              </span>
              <span className="text-[8px] uppercase tracking-[0.3em] text-[#77747A] group-hover:text-[#E8D49A] transition-colors">
                Luxury IMAX Theatre
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-xs uppercase tracking-[0.22em] font-medium transition-all relative py-1 hover:text-[#E8D49A] flex items-center gap-1.5 ${
                    isActive ? 'text-[#E8D49A]' : 'text-[#B3B0B8]'
                  }`}
                >
                  {link.name}
                  {link.count !== undefined && link.count > 0 && (
                    <span className="w-4 h-4 rounded-full bg-[#5B0F1E] border border-[#D4AF37]/50 text-[9px] font-mono flex items-center justify-center text-[#E8D49A]">
                      {link.count}
                    </span>
                  )}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-3">
            {/* Cinema Location Picker */}
            <div className="relative hidden md:block">
              <button
                onClick={() => setLocationDropdownOpen(!locationDropdownOpen)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full glass-cinema hover:border-[#D4AF37]/60 transition-all text-xs text-[#F5EFE6]"
                title="Select Cinema Location"
                aria-haspopup="true"
                aria-expanded={locationDropdownOpen}
              >
                <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span className="max-w-[140px] truncate text-[11px] font-medium">
                  {selectedCinema.name.replace('CINÉMA ', '')}
                </span>
                <ChevronDown className={`w-3 h-3 text-[#77747A] transition-transform ${locationDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {locationDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    className="absolute right-0 mt-2 w-72 glass-cinema-velvet rounded-xl p-2 shadow-2xl border border-[#D4AF37]/30 z-50 overflow-hidden"
                  >
                    <div className="px-3 py-2 text-[10px] uppercase font-mono tracking-wider text-[#77747A] border-b border-[#300812]">
                      Select Premium Theatre
                    </div>
                    {MOCK_CINEMAS.map((cinema) => (
                      <button
                        key={cinema.id}
                        onClick={() => {
                          setSelectedCinema(cinema);
                          setLocationDropdownOpen(false);
                        }}
                        className={`w-full text-left px-3 py-2.5 rounded-lg text-xs transition-colors flex flex-col gap-0.5 mt-1 ${
                          selectedCinema.id === cinema.id
                            ? 'bg-[#5B0F1E]/50 text-[#E8D49A] border border-[#D4AF37]/30'
                            : 'text-[#B3B0B8] hover:bg-white/5'
                        }`}
                      >
                        <span className="font-serif font-bold text-sm text-[#F5EFE6]">
                          {cinema.name}
                        </span>
                        <span className="text-[10px] text-[#77747A] truncate">
                          {cinema.address}
                        </span>
                        <span className="text-[9px] text-[#D4AF37] font-mono mt-0.5">
                          {cinema.distance} • {cinema.screens.length} Auditoriums
                        </span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Quick Booking CTA */}
            <Link
              to="/seat-selection"
              className="relative inline-flex items-center gap-2 px-4 py-2 rounded-full overflow-hidden group border border-[#D4AF37]/70 bg-gradient-to-r from-[#300812] to-[#5B0F1E] hover:border-[#E8D49A] shadow-gold-glow transition-all"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#E8D49A] group-hover:rotate-12 transition-transform" />
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-gold-gradient">
                Book Tickets
              </span>
              {selectedSeats.length > 0 && (
                <span className="w-5 h-5 rounded-full bg-[#D4AF37] text-[#0A0A0C] text-[10px] font-bold flex items-center justify-center font-mono">
                  {selectedSeats.length}
                </span>
              )}
            </Link>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-[#F5EFE6] hover:text-[#D4AF37] focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed inset-0 z-40 lg:hidden glass-cinema-velvet pt-24 px-6 flex flex-col justify-between pb-8 border-l border-[#D4AF37]/30"
          >
            <div className="flex flex-col gap-5">
              <div className="text-[10px] font-mono tracking-widest text-[#77747A] uppercase border-b border-[#300812] pb-2">
                Main Menu
              </div>
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-serif text-2xl text-[#F5EFE6] hover:text-gold-gradient transition-colors flex items-center justify-between"
                >
                  <span>{link.name}</span>
                  {link.count !== undefined && link.count > 0 && (
                    <span className="px-2 py-0.5 rounded-full bg-[#5B0F1E] border border-[#D4AF37]/50 text-xs text-[#E8D49A]">
                      {link.count} Active
                    </span>
                  )}
                </Link>
              ))}

              <div className="pt-4 border-t border-[#300812]">
                <div className="text-[10px] font-mono tracking-widest text-[#77747A] uppercase mb-2">
                  Select Location
                </div>
                {MOCK_CINEMAS.map((cinema) => (
                  <button
                    key={cinema.id}
                    onClick={() => {
                      setSelectedCinema(cinema);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full text-left p-2 rounded-lg text-xs mb-1 ${
                      selectedCinema.id === cinema.id
                        ? 'bg-[#5B0F1E] text-[#E8D49A] border border-[#D4AF37]/40'
                        : 'text-[#B3B0B8]'
                    }`}
                  >
                    {cinema.name} ({cinema.city})
                  </button>
                ))}
              </div>
            </div>

            <div className="text-center text-[10px] text-[#77747A] uppercase tracking-widest font-mono">
              CINÉMA • YOUR SEAT. YOUR STORY.
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
