/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'royal-black': '#09080F',
        'deep-black': '#100D19',
        'royal-purple': '#7136C9',
        'electric-purple': '#9B5CFF',
        mustard: '#D9A928',
        'soft-gold': '#F0CA68',
      },
      fontFamily: {
        sans: ['"IBM Plex Sans Arabic"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
