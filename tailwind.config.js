/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: "#183D2B",
        natural: "#638B48",
        ivory: "#F8F7F0",
        stone: "#D8D0C2",
        charcoal: "#242B26",
      },
      fontFamily: {
        serif: ['"Fraunces"', "Georgia", "serif"],
        sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 14px 36px -14px rgba(24, 61, 43, 0.16)",
        card: "0 24px 56px -20px rgba(36, 43, 38, 0.22)",
      },
    },
  },
  plugins: [],
};