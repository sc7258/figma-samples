/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          500: '#6C63FF',
          600: '#544bff',
        },
        ink: '#252525',
        muted: '#c3c1e6'
      },
    },
  },
  plugins: [],
}
