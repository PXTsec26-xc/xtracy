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
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
        display: ["var(--font-display)", "var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "Consolas", "monospace"],
      },
      colors: {
        gold: {
          champagne: "#E8B95F",
          metallic: "#C99A43",
          light: "#F5D799",
          deep: "#9B742E",
        },
        navy: {
          midnight: "#07111C",
          surface: "#0D1724",
        },
        graphite: {
          deep: "#111923",
          panel: "#141D28",
          elevated: "#1A2432",
        },
        platinum: "#F4F5F7",
        silver: "#C5CBD2",
        brand: {
          blue: "#C99A43",
          cyan: "#E8B95F",
          electric: "#A87B2A",
          deepBlue: "#07111C",
          violet: "#9B742E",
          purple: "#C99A43",
          teal: "#D4A853",
        },
        darkBg: {
          DEFAULT: "#07111C",
          card: "#0D1622",
          secondary: "#111923",
          panel: "#141D28",
        },
        status: {
          safe: "#10b981",
          caution: "#f59e0b",
          orange: "#f97316",
          critical: "#ef4444",
        },
      },
      backgroundImage: {
        "glass-gradient":
          "linear-gradient(135deg, rgba(20, 29, 40, 0.78) 0%, rgba(11, 20, 31, 0.65) 100%)",
        "glass-gradient-subtle":
          "linear-gradient(135deg, rgba(20, 29, 40, 0.6) 0%, rgba(11, 20, 31, 0.45) 100%)",
        "gold-gradient":
          "linear-gradient(135deg, #F3D184 0%, #E8B95F 48%, #C99A43 100%)",
        "cyber-radial":
          "radial-gradient(circle at 50% 0%, rgba(232, 185, 95, 0.12) 0%, rgba(201, 154, 67, 0.04) 50%, transparent 80%)",
      },
      boxShadow: {
        glass: "0 12px 36px 0 rgba(0, 0, 0, 0.55)",
        glowBlue: "0 0 24px -4px rgba(232, 185, 95, 0.35)",
        glowGold: "0 0 28px -4px rgba(232, 185, 95, 0.42)",
        glowTeal: "0 0 20px -3px rgba(201, 154, 67, 0.3)",
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-6px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
