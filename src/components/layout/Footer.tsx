import React from 'react';
import { Link } from 'react-router-dom';
import { Film, ShieldCheck, Heart, Sparkles, ExternalLink } from 'lucide-react';

const LinkedInIcon: React.FC<{ className?: string }> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76c-.83 0-1.5.67-1.5 1.5 0 .82.67 1.5 1.5 1.5s1.5-.68 1.5-1.5c0-.83-.67-1.5-1.5-1.5m1.39 9.74v-8.37H5.07v8.37h2.78Z" />
  </svg>
);

const GitHubIcon: React.FC<{ className?: string }> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#070709] border-t border-[#300812] text-xs text-[#77747A] pt-16 pb-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-[#1A0307]">
          {/* Brand Col */}
          <div className="space-y-3">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#300812] to-[#5B0F1E] border border-[#D4AF37]/50 flex items-center justify-center">
                <Film className="w-4 h-4 text-[#E8D49A]" />
              </div>
              <span className="font-serif text-2xl font-black tracking-[0.2em] text-gold-gradient uppercase">
                CINÉMA
              </span>
            </Link>
            <p className="text-[11px] text-[#B3B0B8] leading-relaxed">
              Your Seat. Your Story. The sovereign destination for luxury 70mm, IMAX Dual Laser, and Dolby Atmos cinematic exhibition.
            </p>
            <div className="text-[10px] font-mono text-[#D4AF37]">
              Mumbai • Colaba • Bandra • Lower Parel
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif font-bold text-sm text-[#F5EFE6] uppercase tracking-wider mb-3">
              Navigation
            </h4>
            <ul className="space-y-2">
              <li>
                <Link to="/movies" className="hover:text-[#E8D49A] transition-colors">
                  Master Movie Catalogue
                </Link>
              </li>
              <li>
                <Link to="/showtimes" className="hover:text-[#E8D49A] transition-colors">
                  Daily Showtime Registry
                </Link>
              </li>
              <li>
                <Link to="/experiences" className="hover:text-[#E8D49A] transition-colors">
                  IMAX & Velvet Experiences
                </Link>
              </li>
              <li>
                <Link to="/offers" className="hover:text-[#E8D49A] transition-colors">
                  Patron Privilege Vouchers
                </Link>
              </li>
              <li>
                <Link to="/my-tickets" className="hover:text-[#E8D49A] transition-colors">
                  My Reserved Passes
                </Link>
              </li>
            </ul>
          </div>

          {/* Technology & Standards */}
          <div>
            <h4 className="font-serif font-bold text-sm text-[#F5EFE6] uppercase tracking-wider mb-3">
              Technical Standards
            </h4>
            <ul className="space-y-2 text-[11px]">
              <li>IMAX® Dual 4K Commercial Laser</li>
              <li>Dolby Atmos® 128-Object Sound</li>
              <li>Christie Digital 4K RGB Pure Laser</li>
              <li>Motorized Italian Velvet Recliners</li>
              <li>Hygienic Ozone Air Purification</li>
            </ul>
          </div>

          {/* Concierge */}
          <div>
            <h4 className="font-serif font-bold text-sm text-[#F5EFE6] uppercase tracking-wider mb-3">
              VIP Butler Concierge
            </h4>
            <p className="text-[11px] text-[#B3B0B8] leading-relaxed mb-3">
              Need assistance booking private auditoria or custom dining reservations?
            </p>
            <div className="font-mono text-xs text-[#E8D49A]">
              concierge@cinema.luxury
            </div>
            <div className="font-mono text-xs text-[#77747A] mt-1">
              +91 (022) 8000-CINEMA
            </div>
          </div>
        </div>

        {/* Bottom Credits & Creator Signature */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px]">
          <div>
            © {new Date().getFullYear()} CINÉMA Private Auditoria Ltd. All rights reserved.
          </div>

          {/* Luxury Creator Badge */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 px-4 py-2 rounded-full bg-[#120E15]/95 border border-[#D4AF37]/35 shadow-2xl backdrop-blur-md">
            <span className="text-[#A39FA8] text-xs">Architected & Developed by</span>
            <span className="font-serif font-bold text-xs tracking-wider text-gold-gradient uppercase">
              S S MANIKANDA PRABU
            </span>
            <span className="text-[#D4AF37]/50 hidden sm:inline">•</span>
            <div className="flex items-center gap-2">
              <a
                href="https://github.com/SSManikandaprabu"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 text-[#E8D49A] hover:text-white border border-[#D4AF37]/40 hover:border-[#D4AF37] transition-all font-mono text-[11px] font-semibold cursor-pointer group shadow-sm"
                title="View S S Manikanda Prabu on GitHub"
              >
                <GitHubIcon className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" />
                <span>GitHub</span>
                <ExternalLink className="w-2.5 h-2.5 opacity-70 group-hover:opacity-100" />
              </a>
              <a
                href="https://www.linkedin.com/in/s-s-manikanda-prabu-40070b325/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0A66C2]/20 hover:bg-[#0A66C2] text-[#70B5F9] hover:text-white border border-[#0A66C2]/50 hover:border-[#0A66C2] transition-all font-mono text-[11px] font-semibold cursor-pointer group shadow-sm"
                title="Connect with S S Manikanda Prabu on LinkedIn"
              >
                <LinkedInIcon className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" />
                <span>LinkedIn</span>
                <ExternalLink className="w-2.5 h-2.5 opacity-70 group-hover:opacity-100" />
              </a>
            </div>
          </div>

          <div className="flex items-center gap-4 text-[#77747A]">
            <span>Privacy Charter</span>
            <span>•</span>
            <span>Terms of Admission</span>
            <span>•</span>
            <span>Cinema Etiquette</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
