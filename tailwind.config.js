/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ieee: {
          blue: '#00629B',
          darkBlue: '#003C63',
          cyan: '#00A0D2',
        },
      },
    },
  },
  plugins: [],
};
