/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./pages/**/*.js", "./components/**/*.js"],
  theme: {
    screens: {
      sm: "640px",
      md: "768px",
      lg: "960px",
      xl: "1200px",
    },
    extend: {
      colors: {
        ink: "#0b1020",
        raised: "#141a2e",
        line: "#2a3250",
        muted: "#aab2c8",
        // Text and lines. Bright enough to read on ink at small sizes.
        accent: "#ff5a4d",
        // Filled buttons. Dark enough for white text.
        "accent-fill": "#d9271e",
      },
      fontFamily: {
        sora: ["var(--font-sora)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
