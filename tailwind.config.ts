import type { Config } from 'tailwindcss'

const config: Config = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'],
        'roboto': ['Roboto Mono', 'monospace'],
      },
      colors: {
        'l-gray': '#88CDC6',
        'd-gray': '#9B9A9A',
      }
    },
  },
  plugins: [],
}

export default config