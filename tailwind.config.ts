import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // Dark theme - Purple, Black, Sea Blue
        dark: {
          bg: "#0a0a12",
          surface: "#12121e",
          card: "#1a1a2e",
          border: "#2a2a4a",
          hover: "#22223a",
          accent: "#6c5ce7",
          "accent-light": "#a29bfe",
          sea: "#00b4d8",
          "sea-light": "#48cae4",
          glow: "#7c3aed",
          text: "#e2e8f0",
          muted: "#94a3b8",
        },
        // Light theme - White, Off-white, Dusty Pink
        light: {
          bg: "#faf8f6",
          surface: "#ffffff",
          card: "#ffffff",
          border: "#f0e6e0",
          hover: "#fdf2f0",
          accent: "#d4748a",
          "accent-light": "#e8a0b2",
          blush: "#f5e6e8",
          rose: "#c9839a",
          text: "#2d2d3a",
          muted: "#7a7a8a",
        },
      },
      boxShadow: {
        "glow-purple": "0 0 20px rgba(108, 92, 231, 0.15)",
        "glow-sea": "0 0 20px rgba(0, 180, 216, 0.15)",
        "glow-pink": "0 0 20px rgba(212, 116, 138, 0.15)",
        "card-dark": "0 2px 12px rgba(0,0,0,0.3)",
        "card-light": "0 2px 12px rgba(0,0,0,0.04)",
      },
    },
  },
  plugins: [],
};
export default config;
