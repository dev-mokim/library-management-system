import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/features/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        base: {
          DEFAULT: "#F6F6F2",
          surface: "#FFFFFF",
          muted: "#ECECE5",
          border: "#DCDCD2",
        },
        ink: {
          DEFAULT: "#0D2B22",
          light: "#1E4237",
          muted: "#4A665D",
        },
        primary: {
          DEFAULT: "#165B46",
          hover: "#114736",
          soft: "#E4EFEA",
          foreground: "#F6F6F2",
        },
        accent: {
          DEFAULT: "#D6B56E",
          hover: "#C5A156",
          soft: "#F7F1E1",
          foreground: "#0D2B22",
        },
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        lg: "0.75rem",
        md: "0.5rem",
        sm: "0.375rem",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
export default config;
