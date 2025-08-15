import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          light: '#4f46e5',
          DEFAULT: '#4338ca',
          dark: '#3730a3',
        },
        secondary: {
          light: '#ec4899',
          DEFAULT: '#db2777',
          dark: '#9d174d',
        },
        background: '#f9fafb',
        foreground: '#1f2937',
      },
    },
  },
  plugins: [],
};

export default config;