import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#06070A',
        graphite: '#0D0F14',
        steel: '#151922',
        'slate-edge': '#232936',
        silver: {
          50: '#F5F7FA',
          100: '#E9EDF3',
          200: '#D3DAE4',
          300: '#B7C0CE',
          400: '#97A2B4',
          500: '#7A8599',
          600: '#5D687B',
          700: '#454E5E',
          800: '#2F3642',
          900: '#1C212A',
        },
        accent: {
          300: '#A9C9FF',
          400: '#7FB0FF',
          500: '#5B96F5',
          600: '#3F78D8',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        heading: ['"Sora"', 'system-ui', 'sans-serif'],
        body: ['"Manrope"', 'system-ui', 'sans-serif'],
      },
      screens: {
        xs: '420px',
        '3xl': '1760px',
      },
      aspectRatio: {
        cinema: '21 / 9',
        car: '16 / 10',
        portrait: '4 / 5',
      },
      transitionTimingFunction: {
        'expo-out': 'cubic-bezier(0.16, 1, 0.3, 1)',
        luxe: 'cubic-bezier(0.65, 0, 0.35, 1)',
        snap: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
    },
  },
  plugins: [],
};

export default config;
