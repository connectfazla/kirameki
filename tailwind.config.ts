import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Forest green ink + warm bone + persimmon (shu-iro) accent
        bone: {
          DEFAULT: "#EFEBE1",
          50: "#F6F3EC",
          100: "#EFEBE1",
          200: "#E4DECF",
          300: "#D6CDB8",
        },
        forest: {
          DEFAULT: "#1B2A22",
          900: "#141F19",
          800: "#1B2A22",
          700: "#26382E",
          600: "#3A4F42",
          500: "#516557",
          400: "#7B8C80",
          300: "#A7B3AA",
        },
        persimmon: {
          DEFAULT: "#B8482B",
          600: "#A53E24",
          500: "#B8482B",
          400: "#C86A4F",
        },
      },
      fontFamily: {
        serif: ["var(--font-newsreader)", "Georgia", "serif"],
        sans: ["var(--font-schibsted)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.03em",
      },
      maxWidth: {
        content: "1360px",
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
