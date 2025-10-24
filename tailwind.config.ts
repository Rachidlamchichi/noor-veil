import type { Config } from "tailwindcss"

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        "noor-taupe": "#8B7355",
        "noor-cream": "#F5F1ED",
        "noor-gold": "#C9A86A",
        "noor-text": "#2C2420",
        "noor-bg": "#FEFDFB",
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', "serif"],
        sans: ["Inter", "sans-serif"],
      },
      boxShadow: {
        header: "0 10px 30px -15px rgba(0, 0, 0, 0.25)",
      },
    },
  },
  plugins: [],
}

export default config
