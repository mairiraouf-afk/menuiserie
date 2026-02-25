/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        wood: {
          50: '#faf8f5',
          100: '#f5f0e8',
          200: '#e8dcc8',
          300: '#d4c0a0',
          400: '#b89d7a',
          500: '#9d7a5a',
          600: '#8b6b4d',
          700: '#6d5440',
          800: '#5a4635',
          900: '#4a3a2d',
        },
        beige: {
          50: '#fefdfb',
          100: '#fdf9f0',
          200: '#faf2d9',
          300: '#f5e6b8',
          400: '#eed28f',
          500: '#e5ba6b',
          600: '#d9a04a',
          700: '#c0853a',
          800: '#9d6a32',
          900: '#80582d',
        },
        anthracite: {
          50: '#f6f6f6',
          100: '#e7e7e7',
          200: '#d1d1d1',
          300: '#b0b0b0',
          400: '#888888',
          500: '#6d6d6d',
          600: '#5d5d5d',
          700: '#4f4f4f',
          800: '#454545',
          900: '#3d3d3d',
        },
      },
      fontFamily: {
        serif: ['Playfair Display', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
