/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-primary': '#0a0e1a',
        'bg-secondary': '#0d1526',
        'bg-card': '#111827',
        'bg-card-hover': '#1a2438',
        'border-dim': '#1e2d45',
        'border-bright': '#2a4a7f',
        'accent-blue': '#1d6fe8',
        'accent-cyan': '#06b6d4',
        'accent-cyan-light': '#67e8f9',
        'status-green': '#22c55e',
        'status-green-dim': '#166534',
        'status-orange': '#f97316',
        'status-orange-dim': '#7c2d12',
        'status-red': '#ef4444',
        'status-red-dim': '#7f1d1d',
        'text-primary': '#e2e8f0',
        'text-secondary': '#94a3b8',
        'text-dim': '#475569',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'spin-slow': 'spin 4s linear infinite',
        'spin-reverse': 'spin-reverse 6s linear infinite',
        'pulse-fast': 'pulse 0.8s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'blink': 'blink 1s step-end infinite',
        'scan': 'scan 3s linear infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'counter': 'counter 0.5s ease-out',
      },
      keyframes: {
        'spin-reverse': {
          from: { transform: 'rotate(360deg)' },
          to: { transform: 'rotate(0deg)' },
        },
        'blink': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        'scan': {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
        'glow': {
          '0%': { boxShadow: '0 0 5px rgba(6, 182, 212, 0.3)' },
          '100%': { boxShadow: '0 0 20px rgba(6, 182, 212, 0.8)' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
