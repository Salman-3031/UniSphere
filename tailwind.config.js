/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        btnColor:'#020258'
      },
       fontFamily: {
        ubantu: ['Ubantu', 'sans-serif'], // 'ubantu' is the Tailwind class name you'll use
        outfit: ['Outfit', 'sans-serif'],
        merienda: ['Merienda', 'sans-serif'],
      },
      container:{
        center: true,
        padding: {
          DEFAULT: '2rem',
          md: '3rem',
          lg: '4rem'
        }
      },
     
    },
  },
  plugins: [],
}