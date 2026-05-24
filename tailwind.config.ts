import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "#0a0a0b",
          soft: "#111114",
          card: "#15151a",
        },
        iron: {
          50: "#fff5f0",
          100: "#ffe1d1",
          200: "#ffb693",
          300: "#ff8859",
          400: "#ff5a29",
          500: "#e63a0a",
          600: "#b82d08",
          700: "#8a2106",
        },
        violet: {
          glow: "#a78bfa",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui"],
        mono: ["var(--font-jetbrains)", "ui-monospace", "Menlo", "monospace"],
        display: ["var(--font-space)", "ui-sans-serif", "system-ui"],
      },
      animation: {
        "gradient-shift": "gradientShift 18s ease-in-out infinite",
        "float": "float 6s ease-in-out infinite",
        "blink": "blink 1s step-end infinite",
        "shimmer": "shimmer 2.5s linear infinite",
      },
      keyframes: {
        gradientShift: {
          "0%, 100%": { transform: "translate(0,0) scale(1)" },
          "33%": { transform: "translate(-5%, 4%) scale(1.05)" },
          "66%": { transform: "translate(4%, -3%) scale(0.97)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        blink: {
          "0%, 50%": { opacity: "1" },
          "50.01%, 100%": { opacity: "0" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
