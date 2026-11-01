/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cinema: {
          bg: '#0A0A0C',
          'bg-secondary': '#111014',
          'bg-card': '#17151C',
          burgundy: '#5B0F1E',
          'burgundy-dark': '#300812',
          'burgundy-deep': '#1A0307',
          gold: '#D4AF37',
          'gold-light': '#E8D49A',
          'gold-muted': '#A68A2D',
          white: '#F5EFE6',
          grey: '#77747A',
          'grey-dark': '#232128',
          'grey-light': '#B3B0B8',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'gold-glow': '0 0 25px rgba(212, 175, 55, 0.35)',
        'gold-glow-lg': '0 0 50px rgba(212, 175, 55, 0.45)',
        'burgundy-glow': '0 0 30px rgba(91, 15, 30, 0.4)',
        'cinema-card': '0 10px 30px -10px rgba(0, 0, 0, 0.7), 0 0 1px 1px rgba(212, 175, 55, 0.15)',
      },
      backgroundImage: {
        'velvet-gradient': 'linear-gradient(135deg, #1A0307 0%, #300812 40%, #5B0F1E 80%, #300812 100%)',
        'gold-gradient': 'linear-gradient(135deg, #E8D49A 0%, #D4AF37 50%, #A68A2D 100%)',
        'gold-metallic': 'linear-gradient(110deg, #E8D49A 0%, #F5EFE6 25%, #D4AF37 50%, #8C6D1F 75%, #D4AF37 100%)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float-slow': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};
