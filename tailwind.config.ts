import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          indigo:  '#6366F1',
          violet:  '#8B5CF6',
          cyan:    '#22D3EE',
          bg:      '#0D0D12',
          surface: '#13131A',
        },
      },
      fontFamily: {
        sans:    ['var(--font-inter)',    'system-ui', 'sans-serif'],
        display: ['var(--font-jakarta)',  'system-ui', 'sans-serif'],
      },
      animation: {
        'pulse-ring':  'pulseRing 2.5s cubic-bezier(0.215,0.61,0.355,1) infinite',
        'float':       'float 6s ease-in-out infinite',
        'float-slow':  'float 8s ease-in-out 1.8s infinite',
        'gradient-x':  'gradientX 4s ease infinite',
      },
      keyframes: {
        pulseRing: {
          '0%':   { transform: 'scale(0.94)', boxShadow: '0 0 0 0 rgba(34,211,238,0.55)' },
          '70%':  { transform: 'scale(1)',    boxShadow: '0 0 0 14px rgba(34,211,238,0)' },
          '100%': { transform: 'scale(0.94)', boxShadow: '0 0 0 0 rgba(34,211,238,0)' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%':     { transform: 'translateY(-14px)' },
        },
        gradientX: {
          '0%,100%': { backgroundPosition: '0% 50%' },
          '50%':     { backgroundPosition: '100% 50%' },
        },
      },
    },
  },
  plugins: [],
}
export default config
