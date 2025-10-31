/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        primary: '#181818',        // dark background color
        accentPurple: '#a259ff',   // your purple accent
        accentGreen: '#3fe97e',    // your green accent
      }
    }
  },
  plugins: []
}
