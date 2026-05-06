import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        plasma: {
          50: "#f7f1ff",
          300: "#c084fc",
          500: "#8b5cf6",
          700: "#6d28d9"
        },
        void: "#05040a",
        neon: "#a7f3d0"
      },
      boxShadow: {
        glow: "0 0 40px rgba(139, 92, 246, 0.35)",
        panel: "0 24px 90px rgba(0, 0, 0, 0.45)"
      },
      backgroundImage: {
        "assistant-radial": "radial-gradient(circle at 50% 0%, rgba(139,92,246,.35), transparent 35%), radial-gradient(circle at 80% 30%, rgba(14,165,233,.18), transparent 30%)"
      }
    }
  },
  plugins: []
};

export default config;
