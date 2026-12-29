import type { Config } from "tailwindcss";

const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      // Values live in app/globals.css
      colors: {
        night: token("night"),
        panel: token("panel"),
        line: token("line"),
        blue: token("blue"),
        pink: token("pink"),
        amber: token("amber"),
        ink: token("text"),
        muted: token("muted"),
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        display: ["Syne", "var(--font-geist-sans)", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
