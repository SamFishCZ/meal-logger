/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        surface: '#1f2937',
        'surface-2': '#374151',
      },
    },
  },
  plugins: [],
}
