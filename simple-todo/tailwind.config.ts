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
        primary: "#6C63FF",
        "primary-dark": "#534CC2",
        "light-gray": "#F7F7F7",
        "dark-gray": "#252525",
        danger: "#E50000",
        "icon-gray": "#CDCDCD",
        "light-purple": "#C3C1E6",
      },
    },
  },
  plugins: [],
};
export default config;
