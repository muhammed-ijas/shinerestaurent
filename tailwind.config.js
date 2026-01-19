/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      screens: {
        'max-xl': { max: '1279px' },
        'max-2xl': { max: '1535px' },
      },
      fontFamily: {
        sans: ['Lufga', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
