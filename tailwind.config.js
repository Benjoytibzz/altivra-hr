/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        altivra: {
          dark: '#2c3e50',
          orange: '#f39c12',
          light: '#ecf0f1',
          success: '#27ae60',
          danger: '#e74c3c'
        }
      }
    },
  },
  plugins: [],
}