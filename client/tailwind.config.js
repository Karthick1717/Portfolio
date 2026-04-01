/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#FFFCF2",
        secondary: "#252422",
        accent: "#EB5E28",
        highlight: "#CCC5B9",
      },
    },
  },
  plugins: [],
}