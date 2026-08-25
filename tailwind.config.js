/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#0a0a0b',
          900: '#121214',
          850: '#171719',
          800: '#1d1d20',
          700: '#26262a',
          600: '#34343a',
          500: '#4a4a52',
          400: '#6b6b76',
          300: '#9a9aa6',
          200: '#c4c4cc',
          100: '#e8e8ec',
        },
        ember: {
          50: '#fff5ed',
          100: '#ffe6d4',
          200: '#ffc8a8',
          300: '#ffa371',
          400: '#ff7a3d',
          500: '#fb5a16',
          600: '#ec420c',
          700: '#c3300c',
          800: '#9b2812',
          900: '#7d2413',
        },
        blood: {
          500: '#dc2626',
          600: '#b91c1c',
          700: '#991b1b',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
        display: ['Clash Display', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 24px -2px rgba(251, 90, 22, 0.45)',
        'glow-soft': '0 0 40px -8px rgba(251, 90, 22, 0.35)',
        card: '0 8px 30px -12px rgba(0,0,0,0.6)',
      },
      keyframes: {
        pulseDot: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.35', transform: 'scale(0.85)' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(12px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        scaleIn: {
          from: { opacity: '0', transform: 'scale(0.96)' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
      },
      animation: {
        'pulse-dot': 'pulseDot 1.4s ease-in-out infinite',
        'slide-up': 'slideUp 0.35s ease-out',
        'fade-in': 'fadeIn 0.3s ease-out',
        'scale-in': 'scaleIn 0.25s ease-out',
      },
    },
  },
  plugins: [],
};
