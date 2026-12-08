import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // Deep Puget Sound navy — page grounds and surfaces.
        navy: {
          50: "#eef4fb",
          100: "#d7e5f5",
          200: "#b0cbe9",
          300: "#7fabd8",
          400: "#4e87c2",
          500: "#2f68a5",
          600: "#215285",
          700: "#1a406a",
          800: "#132f4e",
          900: "#0d2136",
          950: "#071523",
        },
        // Accent — links, badges, focus rings.
        surf: {
          50: "#eafbf7",
          100: "#c9f5eb",
          200: "#96ead9",
          300: "#5bd8c2",
          400: "#2bbfa8",
          500: "#14a48f",
          600: "#0c8375",
          700: "#0e6a5f",
          800: "#10544d",
          900: "#114641",
          950: "#032927",
        },
      },
      fontFamily: {
        sans: ["'Inter Variable'", "Inter", "system-ui", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "'Cascadia Mono'", "Menlo", "monospace"],
      },
      maxWidth: {
        prose: "68ch",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(12px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.5s ease-out both",
      },
    },
  },
  plugins: [typography],
} satisfies Config;
