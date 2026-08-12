/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#1d2433",
        leaf: "#2f7d63",
        coral: "#ee735d",
        skysoft: "#dff3f7",
        paper: "#fffaf4"
      },
      boxShadow: {
        soft: "0 18px 45px rgba(29, 36, 51, 0.10)"
      }
    }
  },
  plugins: []
};
