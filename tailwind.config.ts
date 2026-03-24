import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#2E6B5E',
          light: '#3d8f7e',
          dark: '#1f4a41',
        },
        secondary: {
          DEFAULT: '#F8F5EF',
        },
        accent: {
          DEFAULT: '#C4714A',
          light: '#d4865f',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 2px 20px rgba(0,0,0,0.06)',
        'medium': '0 4px 30px rgba(0,0,0,0.10)',
        'card': '0 1px 8px rgba(46,107,94,0.08)',
      },
    },
  },
  plugins: [],
};
export default config;
