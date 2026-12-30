/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          950: '#071410',
          900: '#0B1D17',
          850: '#0F251E',
          800: '#132C24',
          700: '#1B3B30',
          600: '#274F41',
        },
        gold: {
          300: '#E5CFA0',
          400: '#D2B47C',
          500: '#C4A062',
          600: '#A68247',
        },
        cream: {
          50: '#FAF7F0',
          100: '#F4EFE4',
          200: '#EAE2D2',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        display: ['"Instrument Serif"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
