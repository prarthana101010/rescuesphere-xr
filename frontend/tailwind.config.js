/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Warm Bright Sand / Cream / Terracotta Brown palette (human-crafted, sunlit editorial look)
        navy: {
          950: '#f3ece1',
          900: '#fbf7f0',
          800: '#fffdf9',
          700: '#ede4d5',
          600: '#e2d5c1',
        },
        royal: {
          600: '#8f3d1d',
          500: '#b34e25',
          400: '#cc673b',
          300: '#e08960',
        },
        cyanx: {
          400: '#b45309',
          300: '#d97706',
          200: '#f59e0b',
        },
      },
      fontFamily: {
        sans: ['"Source Sans 3"', '"Noto Sans Devanagari"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Lora"', '"Noto Sans Devanagari"', 'Georgia', 'serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        glass: '0 2px 6px rgba(74, 48, 28, 0.06), 0 12px 28px rgba(74, 48, 28, 0.08)',
        glow: '0 6px 20px rgba(179, 78, 37, 0.18)',
        danger: '0 6px 18px rgba(185, 28, 28, 0.22)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        float: 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};
