import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: "#1C1008",
          secondary: "#2A1A0E",
          card: "#231409",
        },
        gold: {
          primary: "#C4A050",
          light: "#DCB969",
          dim: "#8C6832",
        },
        ink: {
          primary: "#E8D5A3",
          secondary: "#A08050",
          muted: "#6B4E2A",
        },
        line: "#3D2410",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "Playfair Display", "serif"],
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        flicker: {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.85", transform: "scale(1.03)" },
        },
      },
      animation: {
        "fade-in": "fadeIn 500ms ease-out forwards",
        flicker: "flicker 2.5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
