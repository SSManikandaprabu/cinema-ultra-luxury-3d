import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, Crown, ArrowRight, ShieldCheck, Zap, Volume2, Eye } from 'lucide-react';

export const ExperiencesPage: React.FC = () => {
  const experiences = [
    {
      id: 'imax-laser',
      title: 'IMAX® With Dual 4K Laser',
      subtitle: 'The Pinnacle of Large Format Cinema',
      description: 'Custom dual-laser optical engine paired with proprietary 70-foot curved screen geometry. Sharpness, contrast, and luminous color levels never before attained in commercial exhibition.',
      features: ['12-Channel Spatial Sound', '1.43:1 Aspect Ratio Capability', 'Sub-Bass Transducers in every seat'],
      badge: 'Signature Format',
      image: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 'velvet-suites',
      title: 'The Sovereign Velvet Suites',
      subtitle: 'Private Sanctuary of Opulence',
      description: 'A secluded private balcony tier with hand-stitched motorized burgundy velvet recliners, cashmere throws, and a dedicated butler serving fine wines and artisanal hot meals directly to your suite.',
      features: ['Dedicated In-Seat Butler', 'Personal Heating & Lumbar Adjustment', 'Private Lounge Bar Access'],
      badge: 'Ultra VIP',
      image: 'https://images.unsplash.com/photo-1542204165-65bf26472b9b?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 'dolby-cinema',
      title: 'Dolby Cinema & Atmos®',
      subtitle: 'Spectacular Picture & Sound',
      description: 'Dolby Vision dual Christie laser projection rendering true blacks with 1,000,000:1 contrast ratio, coupled with 128 discrete speaker channels that place sound objects anywhere in 3D acoustic space.',
      features: ['Dolby Vision HDR', 'Spatial 3D Soundstage', 'Zero Ambient Reflection Walls'],
      badge: 'Acoustic Master',
      image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: '4dx-dynamic',
      title: '4DX Dynamic Environmental Suite',
      subtitle: 'Beyond the Fourth Dimension',
      description: 'Synchronized motion seats that roll, heave, and pitch with the camera movement, complemented by realistic atmospheric effects including rain, scent, fog, wind, and lightning.',
      features: ['3-DOF Motion Synchrony', 'Curated Atmospheric Sensory FX', 'Custom Heptatactile Feedback'],
      badge: 'Total Immersion',
      image: 'https://images.unsplash.com/photo-1509281373149-e957c6296406?auto=format&fit=crop&w=800&q=80',
    },
  ];

  return (
    <div className="min-h-screen bg-[#0A0A0C] pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full glass-cinema-gold text-xs font-mono uppercase tracking-[0.3em] text-[#D4AF37] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Auditoria Tiers</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-black text-gold-gradient tracking-tight">
            Cinematic Experiences
          </h1>
          <p className="text-xs sm:text-sm text-[#77747A] mt-2">
            Every auditorium at CINÉMA is engineered as a bespoke temple of cinematic illusion.
          </p>
        </div>

        {/* Experience Cards */}
        <div className="space-y-12">
          {experiences.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className={`rounded-3xl p-6 sm:p-10 glass-cinema-velvet border border-[#D4AF37]/35 shadow-2xl flex flex-col lg:flex-row items-center gap-8 ${
                idx % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              {/* Media image */}
              <div className="w-full lg:w-1/2 aspect-video rounded-2xl overflow-hidden border border-[#D4AF37]/30 shadow-lg relative">
                <img
                  src={exp.image}
                  alt={exp.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#0A0A0C]/80 border border-[#D4AF37]/50 text-[#E8D49A] text-[10px] font-mono uppercase tracking-wider backdrop-blur-md">
                  {exp.badge}
                </div>
              </div>

              {/* Text info */}
              <div className="w-full lg:w-1/2 space-y-4">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#D4AF37]">
                  {exp.subtitle}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-extrabold text-[#F5EFE6]">
                  {exp.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#B3B0B8] leading-relaxed font-light">
                  {exp.description}
                </p>

                {/* Features list */}
                <div className="pt-2 space-y-2">
                  {exp.features.map((feat) => (
                    <div key={feat} className="flex items-center gap-2 text-xs text-[#E8D49A]">
                      <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-4">
                  <Link
                    to="/movies"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E8D49A] text-[#0A0A0C] text-xs font-bold uppercase tracking-widest hover:scale-105 transition-transform shadow-gold-glow"
                  >
                    <span>View Showtimes</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
