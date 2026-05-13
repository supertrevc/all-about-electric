import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#1E3A8A',
          50: '#EFF2FB',
          100: '#D6DEF3',
          200: '#A8B6E2',
          300: '#7B8FD2',
          400: '#4D67C1',
          500: '#1E3A8A',
          600: '#182E6E',
          700: '#122353',
          800: '#0C1737',
          900: '#060C1C',
        },
        accent: {
          DEFAULT: '#F59E0B',
          50: '#FEF3DB',
          100: '#FDE4B0',
          200: '#FBC95D',
          300: '#F8B22E',
          400: '#F59E0B',
          500: '#C57F08',
          600: '#945F06',
          700: '#634004',
        },
        ink: {
          DEFAULT: '#0F172A',
          body: '#334155',
          muted: '#64748B',
          soft: '#F8FAFC',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        hero: ['3.25rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
      },
      boxShadow: {
        card: '0 1px 2px rgba(15,23,42,0.04), 0 1px 3px rgba(15,23,42,0.06)',
        lift: '0 10px 30px -10px rgba(30,58,138,0.25), 0 4px 12px -4px rgba(15,23,42,0.08)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.5s ease-out both',
      },
    },
  },
  plugins: [],
};

export default config;
