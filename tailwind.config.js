/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        syne: ['Syne', 'sans-serif'],
        oswald: ['Oswald', 'sans-serif'],
        jakarta: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      colors: {
        prime: {
          bg: '#08080A',
          card: '#111114',
          accent: '#FF5500',
        },
      },
    },
  },
  plugins: [],
};
