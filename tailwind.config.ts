import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#10222F",
        brand: "#3F6FF2",
        mist: "#EAEFFD",
        sky: "#dbe9fd",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      letterSpacing: { display: "-0.055em" },
      keyframes: {
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        orbit: { to: { transform: "rotate(360deg)" } },
      },
      animation: { marquee: "marquee 28s linear infinite", orbit: "orbit 18s linear infinite" },
    },
  },
  plugins: [],
};
export default config;
