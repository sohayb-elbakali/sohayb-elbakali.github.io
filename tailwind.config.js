/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/components/**/*.{ts,tsx}',
    './src/app/**/*.{ts,tsx}',
  ],
  future: {
    // Prevents hover styles from sticking after a tap on touch screens.
    hoverOnlyWhenSupported: true,
  },
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#EDF9FE',
          100: '#D3F0FC',
          200: '#A6E1FA',
          300: '#6CC6EF',
          400: '#2FA3DB',
          500: '#1784C7',
          600: '#0E6BA8',
          700: '#0B5687',
          800: '#0A2472',
          900: '#001C55',
          950: '#00072D',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
