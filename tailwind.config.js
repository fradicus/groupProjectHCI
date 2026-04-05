/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#EBF2FA',
          100: '#D6E4F5',
          200: '#ADC9EB',
          300: '#85AEE0',
          400: '#5C93D6',
          500: '#4A7FC8',
          600: '#3A6BA8',
          700: '#2D5488',
          800: '#203D68',
          900: '#132648',
        },
      },
    },
  },
  plugins: [],
};
