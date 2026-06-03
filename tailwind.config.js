/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        surface: '#08101f',
        panel: '#0f172a',
        glow: '#38bdf8',
      },
      boxShadow: {
        glow: '0 24px 120px rgba(15, 23, 42, 0.28)',
        'glow-cyan': '0 0 45px rgba(56, 189, 248, 0.18)',
        'glow-violet': '0 0 45px rgba(168, 85, 247, 0.2)',
      },
      animation: {
        float: 'float-soft 5s ease-in-out infinite',
        drift: 'drift 18s ease-in-out infinite alternate',
        pulseRing: 'pulse-ring 2.5s ease-out infinite',
      },
    },
  },
  plugins: [],
}
