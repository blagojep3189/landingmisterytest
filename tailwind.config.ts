import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#000000',
        'ink-2': '#0a0908',
        'ink-3': '#13110d',
        gold: {
          DEFAULT: '#7a6200',
          light: '#b8932a',
          bright: '#e3c04a',
          deep: '#5c4a00',
        },
        kraft: {
          light: '#d6ac74',
          DEFAULT: '#bd8a55',
          dark: '#9a6638',
          tape: '#e2cfa3',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        '7xl': '80rem',
      },
    },
  },
  plugins: [],
} satisfies Config
