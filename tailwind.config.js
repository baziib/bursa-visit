/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1B3A2D',
        'primary-dark': '#0D2B1E',
        'primary-light': '#2E5A46',
        gold: '#C9A600',
        'gold-light': '#E0BC00',
        teal: '#0A6E72',
      },
      fontFamily: {
        display: ['Cinzel', 'Georgia', 'serif'],
        body: ['Crimson Text', 'Georgia', 'serif'],
        ui: ['Cairo', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
