import type { Config } from "tailwindcss";

const token = (name: string) => `rgb(var(${name}) / <alpha-value>)`;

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
          DEFAULT: token("--color-base"),
          surface: token("--color-base-surface"),
          muted: token("--color-base-muted"),
          border: token("--color-base-border"),
          foreground: token("--color-on-base"),
        },
        ink: {
          DEFAULT: token("--color-ink"),
          light: token("--color-ink-light"),
          muted: token("--color-ink-muted"),
          accent: token("--color-ink-accent"),
          foreground: token("--color-on-ink"),
        },
        primary: {
          DEFAULT: token("--color-primary"),
          hover: token("--color-primary-hover"),
          soft: token("--color-primary-soft"),
          text: token("--color-primary-text"),
          foreground: token("--color-on-primary"),
          on: token("--color-on-primary"),
        },
        accent: {
          DEFAULT: token("--color-accent"),
          hover: token("--color-accent-hover"),
          soft: token("--color-accent-soft"),
          foreground: token("--color-on-accent"),
          on: token("--color-on-accent"),
        },
        banner: {
          DEFAULT: token("--color-banner"),
          surface: token("--color-banner-surface"),
          ink: token("--color-banner-ink"),
          muted: token("--color-banner-muted"),
        },
        on: {
          base: token("--color-on-base"),
          surface: token("--color-on-surface"),
          ink: token("--color-on-ink"),
          primary: token("--color-on-primary"),
          accent: token("--color-on-accent"),
        },
        chart: {
          grid: token("--color-chart-grid"),
          axis: token("--color-chart-axis"),
          surface: token("--color-chart-surface"),
          text: token("--color-chart-text"),
          primary: token("--color-chart-primary"),
          accent: token("--color-chart-accent"),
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
