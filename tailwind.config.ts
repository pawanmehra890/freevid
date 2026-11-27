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
        brand: {
          50: "#ECFDF5",
          100: "#D1FAE5",
          200: "#A7F3D0",
          300: "#6EE7B7",
          400: "#34D399",
          500: "#10B981",
          600: "#059669",
          700: "#047857",
          800: "#065F46",
          900: "#064E3B",
          950: "#022C22",
        },
        surface: {
          dark: "#050D08",
          card: "#0A1A10",
          border: "#163823",
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-brand": "linear-gradient(135deg, #22C55E 0%, #10B981 50%, #059669 100%)",
        "glass-gradient": "linear-gradient(135deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.02))",
        "mobile-gradient": "linear-gradient(180deg, #0D2416 0%, #08170E 50%, #050D08 100%)",
      },
      boxShadow: {
        "glow-purple": "0 10px 30px -10px rgba(16, 185, 129, 0.45)",
        "glow-green": "0 10px 30px -10px rgba(22, 241, 116, 0.4)",
        "glow-card": "0 20px 40px -15px rgba(5, 150, 105, 0.3)",
        "phone-shadow": "0 35px 60px -15px rgba(0, 0, 0, 0.4), 0 0 40px -10px rgba(16, 185, 129, 0.25)",
      },
      borderRadius: {
        "3xl": "1.75rem",
        "4xl": "2.25rem",
        "5xl": "3rem",
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float": "float 6s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
