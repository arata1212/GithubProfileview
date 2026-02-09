/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  safelist: [
    {
      pattern: /bg-(red|blue|green)-(100|300|500)/,
    },
    {
      pattern: /text-(white|black)/,
    },
    {
      pattern: /(p|px|py)-(2|4|6|8)/,
    },
    {
      pattern: /rounded(-full)?/,
    },
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}