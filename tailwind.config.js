/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'beige-0': '#FFFFFF',
        'beige-10': '#F4F1EE',
        'beige-20': '#F1EBE5',
        'beige-30': '#F4E6DA',
        'beige-40': '#EDDFD0',
        'neutral-10': '#757170',
        'neutral-20': '#453F3D',
        'neutral-30': '#1A1615',
        'accent-blue': '#156CC2',
        'accent-yellow': '#CF8D13',
        'accent-green': '#0EA158',
        'accent-brown': '#754D29',
        'accent-orange': '#C9502E',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}



