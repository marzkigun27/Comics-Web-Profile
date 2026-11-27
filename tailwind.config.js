/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Saans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        primary: ['"Saans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        grey: {
          50: '#f8fafd',
          100: '#f3f6fa',
          150: '#e6ecf5',
          200: '#c5d0e0',
          300: '#54617a',
          400: '#1b2542',
          500: '#141d36',
          600: '#111930',
          800: '#0e1529',
          900: '#0a1022',
        },
        mint: '#76beff',
        azure: '#2b7fff',
        cobalt: '#1420a8',
      },
      fontSize: {
        '2xs': ['0.55rem', { lineHeight: '1' }],
        '1xs': ['0.675rem', { lineHeight: '1.2' }],
        md: ['1.063rem', { lineHeight: '1.35' }],
        '5xl': ['3.125rem', { lineHeight: '1' }],
        '6xl': ['3.75rem', { lineHeight: '0.95' }],
        '7xl': ['4.6875rem', { lineHeight: '0.92' }],
        '7.5xl': ['5.625rem', { lineHeight: '0.9' }],
        '8xl': ['6.25rem', { lineHeight: '0.9' }],
        '8.5xl': ['7.5rem', { lineHeight: '0.9' }],
        '9.5xl': ['10.5rem', { lineHeight: '0.9' }],
        '10xl': ['13.75rem', { lineHeight: '0.9' }],
      },
      letterSpacing: {
        tight: '-0.035em',
        tightish: '-0.025em',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.135, 0.9, 0.15, 1)',
      },
      aspectRatio: {
        '20/9': '20 / 9',
        '4/3': '4 / 3',
      },
      gridTemplateColumns: {
        '20': 'repeat(20, minmax(0, 1fr))',
      },
      gridColumn: {
        'span-16': 'span 16 / span 16',
        'span-17': 'span 17 / span 17',
        'span-20': 'span 20 / span 20',
      },
    },
  },
  plugins: [],
};
