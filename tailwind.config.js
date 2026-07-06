/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        creme: '#fdf9f6',
        blush: '#f2cdd9',
        'blush-soft': '#fbeef3',
        'azul-bebe': '#c5d9ee',
        'azul-soft': '#eaf2fa',
        rose: '#c06b8a',
        'rose-deep': '#a4526f',
        dourado: '#c9a84c',
        'dourado-deep': '#b3923a',
        vinho: '#2d1b26',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['"DM Sans"', 'sans-serif'],
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        sheetUp: {
          '0%': { transform: 'translateY(100%)' },
          '100%': { transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        floatY: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      animation: {
        marquee: 'marquee 38s linear infinite',
        sheetUp: 'sheetUp .35s cubic-bezier(.16,1,.3,1) both',
        fadeIn: 'fadeIn .25s ease both',
        floatY: 'floatY 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
