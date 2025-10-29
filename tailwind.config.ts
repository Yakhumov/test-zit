import { COLORS } from "@/constants/colors";
import type { Config } from "tailwindcss";


const config: Config = {
  content: [
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],

  theme: {
    extend: {
      colors: COLORS,
      padding: {
        layout: "1.5rem",
      },
      transitionTimingFunction: {
        DEFAULT: "ease-in-out",
      },
      transitionDuration: {
        DEFAULT: "333ms",
      },
    },
  },
  plugins: [],
};

export default config;
