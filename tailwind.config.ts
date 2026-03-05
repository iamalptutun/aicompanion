import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        midnight: {
          950: "#010510",
          900: "#020617",
          800: "#050d1e",
          700: "#0a1628",
          600: "#0f1f38",
          500: "#162845",
        },
        gold: {
          300: "#fde68a",
          400: "#fcd34d",
          500: "#fbbf24",
          600: "#f59e0b",
          700: "#d97706",
        },
      },
      fontFamily: {
        sans: ["var(--font-poppins)", "sans-serif"],
        display: ["var(--font-poppins)", "sans-serif"],
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #fbbf24 0%, #f59e0b 50%, #d97706 100%)",
        "card-glass": "linear-gradient(135deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)",
        "midnight-radial": "radial-gradient(ellipse at top, #0a1628 0%, #020617 60%)",
      },
      boxShadow: {
        "gold-glow": "0 0 20px rgba(251,191,36,0.35), 0 0 40px rgba(251,191,36,0.15)",
        "gold-glow-sm": "0 0 10px rgba(251,191,36,0.3)",
        "glass": "0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.08)",
        "card-hover": "0 20px 60px rgba(0,0,0,0.6), 0 0 30px rgba(251,191,36,0.15)",
      },
      animation: {
        "pulse-gold": "pulse-gold 2s ease-in-out infinite",
        "float": "float 3s ease-in-out infinite",
        "shimmer": "shimmer 2s linear infinite",
      },
      keyframes: {
        "pulse-gold": {
          "0%, 100%": { boxShadow: "0 0 15px rgba(251,191,36,0.3)" },
          "50%": { boxShadow: "0 0 30px rgba(251,191,36,0.6), 0 0 60px rgba(251,191,36,0.2)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-6px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
