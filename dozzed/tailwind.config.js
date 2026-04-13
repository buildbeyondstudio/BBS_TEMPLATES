/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-green': '#1B4332',
        'brand-green-dark': '#0F2B1F',
        'brand-cream': '#FAF3E0',
        'brand-gold': '#C8A96E',
        'brand-charcoal': '#1A1A1A',
      },
      fontFamily: {
        'futura': ['Futura', 'sans-serif'],
        'djingo': ['Djingo', 'sans-serif'],
      },
      maxWidth: {
        'content': '1280px',
      },
    },
  },
  plugins: [],
}