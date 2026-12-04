/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        display: ['Manrope', 'sans-serif'],
      },
      colors: {
        ink: '#17172b',
        violet: '#7658ed',
        lilac: '#f4f0ff',
      },
      boxShadow: {
        soft: '0 18px 55px rgba(35, 25, 80, .09)',
      },
    },
  },
  plugins: [],
}