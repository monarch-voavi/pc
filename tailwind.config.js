/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        bg: {
          primary: '#0a0a0f',
          secondary: '#111118',
          card: '#16161e',
          hover: '#1e1e2a',
        },
        purple: {
          400: '#c084fc',
          500: '#a855f7',
          600: '#9333ea',
          glow: 'rgba(168, 85, 247, 0.15)',
        },
        green: {
          400: '#4ade80',
          500: '#22c55e',
          glow: 'rgba(74, 222, 128, 0.15)',
        },
        border: {
          DEFAULT: '#2a2a3a',
          active: '#a855f7',
        },
      },
      boxShadow: {
        'purple-glow': '0 0 20px rgba(168, 85, 247, 0.3)',
        'green-glow': '0 0 20px rgba(74, 222, 128, 0.2)',
        'card': '0 4px 24px rgba(0, 0, 0, 0.4)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
}
