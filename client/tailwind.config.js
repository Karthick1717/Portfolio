/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#F9FAFB",   // Off White
        primary: "#2563EB",      // Blue
        accent: "#111827",       // Dark Gray
        highlight: "#14B8A6",    // Teal
      },
    },
    animation: {
    marquee: "marquee 20s linear infinite",
    "marquee-reverse": "marqueeReverse 20s linear infinite",
  },
  keyframes: {
    marquee: {
      "0%": { transform: "translateX(0%)" },
      "100%": { transform: "translateX(-50%)" },
    },
    marqueeReverse: {
      "0%": { transform: "translateX(-50%)" },
      "100%": { transform: "translateX(0%)" },
    },
  }
  },
  plugins: [],
}