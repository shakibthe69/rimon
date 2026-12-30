/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        midnight: '#090611',
        burgundy: {
          DEFAULT: '#5B1025',
          light: '#7D1935',
          dark: '#320814',
        },
        gold: {
          DEFAULT: '#D4AF37',
          light: '#F3DC86',
          dark: '#9A7818',
          muted: 'rgba(212, 175, 55, 0.35)',
        },
        champagne: '#F5E6C8',
        crimson: '#8B0000',
      },
      fontFamily: {
        display: ['"Cinzel"', 'Georgia', 'serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Poppins"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        gold: '0 0 25px rgba(212, 175, 55, 0.28), 0 0 60px rgba(212, 175, 55, 0.12)',
        'gold-strong': '0 0 35px rgba(212, 175, 55, 0.55), 0 0 80px rgba(212, 175, 55, 0.24)',
        royal: '0 25px 70px rgba(0, 0, 0, 0.65), 0 0 40px rgba(91, 16, 37, 0.35)',
      },
    },
  },
  plugins: [],
};
