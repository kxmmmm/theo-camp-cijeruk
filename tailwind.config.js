/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        camp: {
          dark: "#002114",
          forest: "#012D1D",
          green: "#065F46",
          "green-hover": "#047857",
          "green-dark": "#064E3B",
          mint: "#10B981",
          "mint-light": "#D1FAE5",
          "mint-accent": "#34D399",
          gray: "#F9F9FB",
          "gray-light": "#F3F3F6",
          border: "#E2E2E5",
          amber: "#F59E0B",
          "amber-light": "#FEF3C7",
        },
      },
      fontFamily: {
        sans: ["var(--font-jakarta)", "sans-serif"],
        heading: ["var(--font-outfit)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      boxShadow: {
        card: "0 4px 20px -2px rgba(1, 45, 29, 0.08)",
        "card-hover": "0 10px 25px -3px rgba(1, 45, 29, 0.14)",
        xs: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
        "2xs": "0 1px 1px 0 rgba(0, 0, 0, 0.04)",
      },
      dropShadow: {
        xs: "0 1px 1px rgba(0, 0, 0, 0.15)",
        "2xs": "0 1px 0.5px rgba(0, 0, 0, 0.12)",
      },
      backdropBlur: {
        xs: "2px",
      },
      scale: {
        98: "0.98",
      },
    },
  },
  plugins: [],
};
