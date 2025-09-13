import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
      },
      screens: {
        xs: '420px',
      },
      colors: {
        brand: {
          50: '#faf5ff',
          100: '#f3e8ff',
          200: '#e9d5ff',
          300: '#d8b4fe',
          400: '#c084fc',
          500: '#a855f7',
          600: '#9333ea',
          700: '#7e22ce',
          800: '#6b21a8',
          900: '#581c87',
        },
        surface: {
          base: 'rgba(255 255 255 / 0.04)',
          subtle: 'rgba(255 255 255 / 0.025)',
        },
      },
      boxShadow: {
        card: '0 3px 18px -4px rgba(0,0,0,.55), 0 0 0 1px rgba(255,255,255,0.03) inset',
      },
      backgroundImage: {
        'grid-noise':
          'repeating-linear-gradient(90deg, rgba(255,255,255,0.02) 0 1px, transparent 1px 120px), repeating-linear-gradient(0deg, rgba(255,255,255,0.015) 0 1px, transparent 1px 120px)',
      },
      keyframes: {
        'gradient-shift': {
          '0%,100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'fade-lift': {
          '0%': { opacity: '0', transform: 'translateY(12px) scale(.985)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        'orbit-glow': {
          '0%': { transform: 'translate(-10%, -10%) scale(1)', opacity: '.48' },
          '50%': { transform: 'translate(6%,4%) scale(1.12)', opacity: '.30' },
          '100%': { transform: 'translate(-10%, -10%) scale(1)', opacity: '.48' },
        },
      },
      animation: {
        'gradient-shift': 'gradient-shift 9s ease infinite',
        'fade-lift': 'fade-lift .7s cubic-bezier(.16,.8,.3,1) both',
        'orbit-glow': 'orbit-glow 26s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
