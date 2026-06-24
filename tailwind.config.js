/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#060810",
          900: "#0A0E1A",
          800: "#0F1525",
          700: "#131929",
          600: "#1C2235",
        },
        steel: "#8892A4",
        indigo: {
          DEFAULT: "#4F6EF7",
          dark: "#3d5ee0",
        },
        teal: "#22C9A0",
        amber: "#F5A623",
        violet: "#E05FD8",
        frost: "#F7F8FC",
      },
      fontFamily: {
        sans: ["-apple-system", "BlinkMacSystemFont", "'Segoe UI'", "Roboto", "sans-serif"],
        mono: ["'JetBrains Mono'", "'Fira Code'", "monospace"],
      },
      letterSpacing: {
        tightest: "-0.04em",
        tighter: "-0.03em",
        tight: "-0.02em",
        wide: "0.06em",
        wider: "0.10em",
        widest: "0.12em",
      },
    },
  },
  plugins: [],
};
