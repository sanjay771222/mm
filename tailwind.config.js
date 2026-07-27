/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['"Playfair Display"', 'serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        navy: {
          950: '#030712',
          900: '#0a0f1f',
          800: '#111827',
          700: '#1e293b',
          600: '#334155',
        },
        flood: {
          cyan: '#22d3ee',
          blue: '#38bdf8',
          deep: '#0ea5e9',
          safe: '#22c55e',
          warn: '#eab308',
          high: '#f97316',
          crit: '#ef4444',
        },
      },
      boxShadow: {
        glow: '0 0 40px rgba(56, 189, 248, 0.25)',
        'glow-cyan': '0 0 50px rgba(34, 211, 238, 0.35)',
        'glow-red': '0 0 50px rgba(239, 68, 68, 0.4)',
        'glow-orange': '0 0 40px rgba(249, 115, 22, 0.35)',
      },
      animation: {
        'spin-slow': 'spin 14s linear infinite',
      },
    },
  },
  plugins: [],
};
