/** @type {import('tailwindcss').Config} */
export default {
  content: [
   './src/**/*.{js,ts,jsx,tsx}',   // ✅ for Vite, Create React App, or src/ structure
    './app/**/*.{js,ts,jsx,tsx}',   // ✅ for Next.js app/ directory
    './pages/**/*.{js,ts,jsx,tsx}', // ✅ for Next.js pages/ directory
    './components/**/*.{js,ts,jsx,tsx}', 
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}

