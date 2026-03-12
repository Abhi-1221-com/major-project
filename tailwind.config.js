/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      boxShadow: {
        soft: '0 10px 30px rgba(2, 6, 23, 0.08)',
        glow: '0 0 0 1px rgba(56, 189, 248, 0.15), 0 20px 60px rgba(56, 189, 248, 0.10)',
      },
      backgroundImage: {
        'hero-gradient':
          'radial-gradient(1200px 600px at 15% 10%, rgba(56, 189, 248, 0.35), transparent 55%), radial-gradient(900px 500px at 85% 20%, rgba(99, 102, 241, 0.28), transparent 60%), linear-gradient(to bottom, rgba(255,255,255,1), rgba(248,250,252,1))',
      },
    },
  },
  plugins: [],
}

