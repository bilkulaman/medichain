/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#F7F3E9",
        paper: "#FFFDF8",
        ink: "#16261F",
        forest: "#1F3A2E",
        lime: "#C8F169",
        limedark: "#9FD93E",
        coral: "#FF6B4A",
        teal: "#2DD4BF",
        muted: "#6B7A70",
        border: "#E4DFCF",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      borderRadius: { xl2: "1.5rem", pill: "999px" },
      boxShadow: {
        pop: "6px 6px 0px 0px rgba(22,38,31,1)",
        popsm: "3px 3px 0px 0px rgba(22,38,31,1)",
      },
    },
  },
  plugins: [],
};
