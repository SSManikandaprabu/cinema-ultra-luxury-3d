import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, Sparkles, SlidersHorizontal, Film } from 'lucide-react';
import { MOCK_MOVIES } from '../../data/mockData';
import { MovieCard } from '../../components/movies/MovieCard';

export const MoviesPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [selectedLanguage, setSelectedLanguage] = useState('All');
  const [activeTab, setActiveTab] = useState<'now-showing' | 'coming-soon'>('now-showing');
  const [sortBy, setSortBy] = useState<'rating' | 'popularity'>('rating');

  const genres = ['All', 'Sci-Fi', 'Drama', 'Action', 'Biography', 'Adventure', 'Comedy', 'Thriller'];
  const languages = ['All', 'English', 'English (Original)', 'Korean'];

  const filteredMovies = useMemo(() => {
    return MOCK_MOVIES.filter((movie) => {
      // Tab filter
      if (activeTab === 'now-showing' && movie.comingSoon) return false;
      if (activeTab === 'coming-soon' && !movie.comingSoon) return false;

      // Search filter
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesTitle = movie.title.toLowerCase().includes(query);
        const matchesDirector = movie.director.toLowerCase().includes(query);
        const matchesCast = movie.cast.some((c) => c.toLowerCase().includes(query));
        if (!matchesTitle && !matchesDirector && !matchesCast) return false;
      }

      // Genre filter
      if (selectedGenre !== 'All' && !movie.genre.includes(selectedGenre)) {
        return false;
      }

      // Language filter
      if (selectedLanguage !== 'All' && !movie.language.includes(selectedLanguage)) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      return a.title.localeCompare(b.title);
    });
  }, [searchQuery, selectedGenre, selectedLanguage, activeTab, sortBy]);

  return (
    <div className="min-h-screen bg-[#0A0A0C] pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full glass-cinema-gold text-xs font-mono uppercase tracking-[0.3em] text-[#D4AF37] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Master Catalogue</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-black text-gold-gradient tracking-tight">
            Curated Cinematic Works
          </h1>
          <p className="text-xs sm:text-sm text-[#77747A] mt-2">
            Selected for high-contrast IMAX projection and acoustic precision.
          </p>
        </div>

        {/* Tab Switcher (Now Showing vs Coming Soon) */}
        <div className="flex justify-center mb-8">
          <div className="glass-cinema p-1.5 rounded-full border border-[#D4AF37]/30 flex items-center gap-1">
            <button
              onClick={() => setActiveTab('now-showing')}
              className={`px-6 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
                activeTab === 'now-showing'
                  ? 'bg-gradient-to-r from-[#D4AF37] to-[#E8D49A] text-[#0A0A0C] shadow-gold-glow'
                  : 'text-[#B3B0B8] hover:text-[#F5EFE6]'
              }`}
            >
              Now Showing
            </button>
            <button
              onClick={() => setActiveTab('coming-soon')}
              className={`px-6 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
                activeTab === 'coming-soon'
                  ? 'bg-gradient-to-r from-[#D4AF37] to-[#E8D49A] text-[#0A0A0C] shadow-gold-glow'
                  : 'text-[#B3B0B8] hover:text-[#F5EFE6]'
              }`}
            >
              Coming Soon
            </button>
          </div>
        </div>

        {/* Search & Filters Controls */}
        <div className="glass-cinema rounded-2xl p-5 border border-[#D4AF37]/25 shadow-xl mb-10 space-y-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search Input */}
            <div className="relative w-full md:w-96">
              <Search className="w-4 h-4 text-[#77747A] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search film title, director, or cast..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#17151C] border border-[#D4AF37]/20 text-xs text-[#F5EFE6] placeholder-[#77747A] focus:outline-none focus:border-[#D4AF37]"
              />
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-3 w-full md:w-auto justify-end">
              <span className="text-[11px] font-mono text-[#77747A] uppercase">Sort By:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="px-3 py-2 rounded-xl bg-[#17151C] border border-[#D4AF37]/30 text-xs text-[#E8D49A] focus:outline-none"
              >
                <option value="rating">Critic & Patron Rating</option>
                <option value="popularity">Alphabetical Order</option>
              </select>
            </div>
          </div>

          {/* Genre Badges */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none pt-2 border-t border-[#300812]">
            <span className="text-[10px] font-mono uppercase text-[#77747A] flex-shrink-0">
              Genre:
            </span>
            {genres.map((g) => (
              <button
                key={g}
                onClick={() => setSelectedGenre(g)}
                className={`px-3 py-1 rounded-full text-xs transition-all flex-shrink-0 ${
                  selectedGenre === g
                    ? 'bg-[#5B0F1E] border border-[#D4AF37]/60 text-[#E8D49A] font-semibold'
                    : 'bg-[#17151C] text-[#B3B0B8] hover:text-[#F5EFE6]'
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        {/* Movies Grid */}
        {filteredMovies.length === 0 ? (
          <div className="py-20 text-center glass-cinema rounded-2xl border border-dashed border-[#5B0F1E]/50">
            <Film className="w-12 h-12 text-[#77747A] mx-auto mb-3" />
            <h3 className="font-serif text-xl font-bold text-[#F5EFE6]">
              No Masterpieces Found
            </h3>
            <p className="text-xs text-[#77747A] mt-1 max-w-sm mx-auto">
              We couldn't find any films matching your search filters. Try clearing your search parameters.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedGenre('All');
                setSelectedLanguage('All');
              }}
              className="mt-4 px-4 py-2 rounded-xl bg-[#300812] text-[#E8D49A] text-xs font-semibold hover:bg-[#5B0F1E]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
