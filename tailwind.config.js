/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        veyora: {
          bg: '#F7F3EC',
          primary: '#151412',
          cream: '#EEE6DA',
          beige: '#D8C7B2',
          gold: '#A88755',
          muted: '#706A62',
          border: '#DDD4C8',
          footer: '#11100E',
        }
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'DM Sans', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
