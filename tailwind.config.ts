import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: "#00356A", light: "#004B93" },
        blueprint: "#0A2540",
        accent: { DEFAULT: "#FE932C", dark: "#904D00" },
        amber: "#F59E0B",
        surface: "#F8F9FF",
        mist: "#EFF4FF",
        steel: "#CBD5E1",
        ink: "#0B1C30",
        muted: "#424751",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
