/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#121212',
        paper: '#F9F9F9',
        ash: '#F1F1F1',
        bone: '#F6F2E9',
        smoke: '#8A8A8A',
      },
      screens: {
        xs: '420px',
        md: '768px',
        lg: '1024px',
        xl: '1440px',
      },
    },
  },
  plugins: [],
}
