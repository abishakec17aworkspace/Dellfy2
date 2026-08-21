/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        dark: {
          900: "#09090b",
          800: "#121215",
          700: "#1c1c21",
          600: "#27272a",
        },
        primary: {
          500: "#8b5cf6",
          600: "#7c3aed",
          700: "#6d28d9",
        },
        accent: {
          cyan: "#06b6d4",
          pink: "#ec4899",
        }
      },
    },
  },
  plugins: [],
};