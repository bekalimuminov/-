/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        void: {
          DEFAULT: '#05050b',
          deep: '#020207',
          soft: '#0b0b18',
        },
        nebula: {
          violet: '#241a3d',
          indigo: '#161233',
        },
        accent: {
          violet: '#9b8cf9',
          blue: '#6fb3f2',
          lilac: '#c9bdfb',
        },
        ink: {
          DEFAULT: '#f4f2fb',
          soft: '#c7c2dd',
          muted: '#8f89ab',
        },
      },
      fontFamily: {
        display: ['"Manrope"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 40px -8px rgba(155, 140, 249, 0.45)',
        'glow-lg': '0 0 90px -10px rgba(111, 179, 242, 0.35)',
      },
      backdropBlur: {
        xs: '2px',
      },
      keyframes: {
        'pulse-slow': {
          '0%, 100%': { opacity: 0.55 },
          '50%': { opacity: 1 },
        },
      },
      animation: {
        'pulse-slow': 'pulse-slow 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
