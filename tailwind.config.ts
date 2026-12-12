import type { Config } from "tailwindcss"

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.25rem", sm: "1.5rem", lg: "2rem" },
      screens: { "2xl": "1280px" },
    },
    extend: {
      colors: {
        // ── Black/Neon theme ────────────────────────────────
        neon:  "#39FF14",   // pure neon green
        "neon-dim": "#22CC00",
        "neon-soft": "#7FFF00",

        black: {
          DEFAULT: "#000000",
          900: "#0A0A0A",
          800: "#111111",
          700: "#1A1A1A",
          600: "#222222",
          500: "#2E2E2E",
          400: "#3A3A3A",
          300: "#4A4A4A",
          200: "#606060",
          100: "#888888",
        },

        // Keep for light sections
        forest: {
          50:  "#F0FDF4",
          100: "#DCFCE7",
          600: "#16A34A",
          700: "#15803D",
          800: "#166534",
          900: "#14532D",
        },
        ink: {
          50:  "#F8FAF8",
          100: "#EFF3EF",
          200: "#D4DED4",
          300: "#A8BCA8",
          400: "#7A8A7A",
          500: "#5A6E5A",
          600: "#3D4E3D",
          700: "#2D3D2D",
          800: "#1A2A1A",
          900: "#0F1A0F",
          950: "#080E08",
        },
        cream: {
          100: "#FEFAE8",
          500: "#F59E0B",
        },
        // shadcn compat
        border:     "hsl(var(--border))",
        input:      "hsl(var(--input))",
        ring:       "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary:    { DEFAULT: "#39FF14", foreground: "#000000" },
        secondary:  { DEFAULT: "#1A1A1A", foreground: "#39FF14" },
        muted:      { DEFAULT: "#1A1A1A", foreground: "#888888" },
        destructive:{ DEFAULT: "#EF4444", foreground: "#ffffff" },
        card:       { DEFAULT: "#111111", foreground: "#ffffff" },
      },
      fontFamily: {
        display: ["Syne",    "sans-serif"],
        sans:    ["DM Sans", "system-ui", "sans-serif"],
        mono:    ["JetBrains Mono", "Courier New", "monospace"],
      },
      fontSize: {
        "2xs": ["0.625rem", { lineHeight: "1rem" }],
        "3xl": ["1.875rem", { lineHeight: "2.25rem", letterSpacing: "-0.02em" }],
        "4xl": ["2.25rem",  { lineHeight: "2.5rem",  letterSpacing: "-0.025em" }],
        "5xl": ["3rem",     { lineHeight: "1",        letterSpacing: "-0.03em" }],
        "6xl": ["3.75rem",  { lineHeight: "1",        letterSpacing: "-0.035em" }],
        "7xl": ["4.5rem",   { lineHeight: "1",        letterSpacing: "-0.04em" }],
        "8xl": ["6rem",     { lineHeight: "1",        letterSpacing: "-0.045em" }],
      },
      boxShadow: {
        "neon-sm": "0 0 8px rgba(57,255,20,0.3)",
        "neon-md": "0 0 20px rgba(57,255,20,0.25)",
        "card":    "0 1px 3px rgba(0,0,0,0.2), 0 8px 24px rgba(0,0,0,0.3)",
        "card-lg": "0 4px 16px rgba(0,0,0,0.3), 0 20px 48px rgba(0,0,0,0.4)",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      keyframes: {
        ticker: {
          "0%":   { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "fade-up": {
          "0%":   { opacity: "0", transform: "translateY(28px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "float-badge": {
          "0%,100%": { transform: "translateY(0)" },
          "50%":     { transform: "translateY(-8px)" },
        },
        "scan-line": {
          "0%":   { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100vh)" },
        },
      },
      animation: {
        "ticker":     "ticker 30s linear infinite",
        "fade-up":    "fade-up 0.6s cubic-bezier(0.16,1,0.3,1) forwards",
        "float-badge":"float-badge 4s ease-in-out infinite",
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16,1,0.3,1)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}

export default config
