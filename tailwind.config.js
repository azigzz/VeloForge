/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Instrument Serif", "Cormorant Garamond", "Georgia", "serif"],
        sans: ["Manrope", "Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "Consolas", "ui-monospace", "monospace"],
      },
      colors: {
        ink: "#171c22",
        steel: "#273645",
        harbor: "#164e72",
        moss: "#2f7d59",
        citrus: "#d97706",
        paper: "#f6f3ed",
        night: "#090d12",
        graphite: "#141b22",
        terminal: "#62f3a4",
        electric: "#38bdf8",
        ember: "#f97316",
        porcelain: "#f4f1ea",
        line: "rgba(255,255,255,0.12)",
      },
      boxShadow: {
        soft: "0 24px 80px rgba(9, 13, 18, 0.18)",
        panel: "0 18px 48px rgba(9, 13, 18, 0.22)",
      },
    },
  },
  plugins: [],
};
