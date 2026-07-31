import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1rem",
      screens: {
        "2xl": "1290px",
      },
    },
    extend: {
      colors: {
        brand: {
          DEFAULT: "#E22637", // primary red
          dark: "#C41F30",
          light: "#F04353",
        },
        sale: "#22A285", // SALE pill (teal-green)
        hot: "#D51262", // HOT pill (magenta)
        amber: {
          badge: "#F28945", // OUT OF STOCK
        },
        fresh: "#7CC576", // NEW badge green
        ink: "#20272C", // headings near-black
        body: "#5B6670", // body text
        muted: "#8A929A", // muted text
        line: "#E7E9EB", // borders
        surface: "#F4F4F4", // light section / tile bg
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        sans: ["var(--font-body)", "sans-serif"],
      },
      boxShadow: {
        nav: "0 6px 24px -8px rgba(0,0,0,0.14)",
        card: "0 10px 30px -12px rgba(0,0,0,0.15)",
        icon: "0 8px 20px -6px rgba(0,0,0,0.18)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease forwards",
      },
    },
  },
  plugins: [],
};

export default config;
