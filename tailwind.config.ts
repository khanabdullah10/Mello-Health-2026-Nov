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
        primary: {
          DEFAULT: "#044340",
          dark: "#022927",
          light: "#0a5652",
        },
        secondary: {
          DEFAULT: "#9ce069",
          hover: "#8ad057",
        },
        accentGreen: "#5cae1f",
        containerBg: "#fcfaf7",
        paragraph: "#59595d",
        stroke: "#cbcbcb",
        darkBlack: "#040404",
      },
      fontFamily: {
        bricolage: ["var(--font-bricolage)", "sans-serif"],
        poppins: ["var(--font-poppins)", "sans-serif"],
      },
      maxWidth: {
        container: "81rem", // 1296px
      },
      borderRadius: {
        pill: "6.25rem",
        card: "1rem",
        img: "0.625rem",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        marquee: "marquee 28s linear infinite",
        "marquee-fast": "marquee 18s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
