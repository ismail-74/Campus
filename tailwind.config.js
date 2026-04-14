/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#5B4FE8",
        "primary-hover": "#4a3fd4",
        success: "#00C48C",
        warning: "#FF9500",
        danger: "#FF3B30",
        "bg-base": "#F0F4FF",
      },
    },
  },
  plugins: [],
};
