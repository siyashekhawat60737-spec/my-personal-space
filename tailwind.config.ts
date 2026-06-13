import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "bg-primary": "var(--color-bg-primary)",
        "bg-secondary": "var(--color-bg-secondary)",
        "accent-yellow": "var(--color-accent-yellow)",
        "accent-green": "var(--color-accent-green)",
        "accent-blue": "var(--color-accent-blue)",
        "text-primary": "var(--color-text-primary)",
        "text-muted": "var(--color-text-muted)",
      },
      backgroundImage: {
        "accent-gradient": "var(--color-accent-gradient)",
      },
      fontFamily: {
        display: ["var(--font-syne)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
      keyframes: {
        glow: {
          "0%, 100%": {
            boxShadow:
              "0 0 20px rgba(212, 232, 74, 0.3), 0 0 40px rgba(74, 232, 138, 0.15)",
          },
          "33%": {
            boxShadow:
              "0 0 20px rgba(74, 232, 138, 0.3), 0 0 40px rgba(74, 184, 232, 0.15)",
          },
          "66%": {
            boxShadow:
              "0 0 20px rgba(74, 184, 232, 0.3), 0 0 40px rgba(212, 232, 74, 0.15)",
          },
        },
        "pulse-glow": {
          "0%, 100%": {
            opacity: "0.6",
            filter: "blur(8px)",
          },
          "50%": {
            opacity: "1",
            filter: "blur(4px)",
          },
        },
        "border-glow": {
          "0%, 100%": {
            borderColor: "rgba(212, 232, 74, 0.5)",
          },
          "33%": {
            borderColor: "rgba(74, 232, 138, 0.5)",
          },
          "66%": {
            borderColor: "rgba(74, 184, 232, 0.5)",
          },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        glow: "glow 4s ease-in-out infinite",
        "pulse-glow": "pulse-glow 3s ease-in-out infinite",
        "border-glow": "border-glow 4s ease-in-out infinite",
        shimmer: "shimmer 2s linear infinite",
      },
    },
  },
  plugins: [
    require("@tailwindcss/typography"),
  ],
};
export default config;
