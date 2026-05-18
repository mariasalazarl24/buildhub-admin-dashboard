/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        buildhub: {
          orange: '#FF6B35',
          red: '#D63031',
          white: '#FFFFFF',
          black: '#1A1A1A',
          'gray-light': '#F5F5F5',
          gray: '#CCCCCC',
        },
        state: {
          success: '#27AE60',
          info: '#3498DB',
          error: '#E74C3C',
          warning: '#F39C12',
        }
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
