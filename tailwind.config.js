/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {
      colors: {
        sand: '#f3e9dc',
        blush: '#f8e7ea',
        champagne: '#f2e2c8',
        gold: '#c6a56a',
        cocoa: '#4a3b2e',
        mist: '#f8f4ef',
        ivory: '#fffdf8',
        dusk: '#8d7c6b',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Source Sans 3"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 20px 60px -30px rgba(74, 59, 46, 0.35)',
        card: '0 16px 40px -24px rgba(74, 59, 46, 0.35)',
      },
      backgroundImage: {
        'romantic-glow':
          'radial-gradient(circle at top, rgba(246, 226, 210, 0.6), rgba(255, 253, 248, 0.9) 55%, rgba(248, 244, 239, 1) 100%)',
      },
    },
  },
  plugins: [],
};
