/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#FFF5F7",
          100: "#FFE8EE",
          200: "#FFD0DC",
          300: "#FFA9BF",
          400: "#FB7599",
          500: "#F23E72",
          600: "#E11D48",
          700: "#C21141",
          800: "#A0123A",
          900: "#871234",
        },
        cream: "#FAF8F6",
        ink: "#1C1917",
      },
      fontFamily: {
        sans: [
          "Montserrat",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
        display: [
          '"Playfair Display"',
          "Georgia",
          '"Times New Roman"',
          "serif",
        ],
      },
      boxShadow: {
        soft: "0 6px 24px -8px rgba(28, 25, 23, 0.08)",
        brand: "0 10px 30px -8px rgba(225, 29, 72, 0.35)",
      },
      borderRadius: {
        "4xl": "2rem",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "shimmer": {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        float: "float 4s ease-in-out infinite",
        shimmer: "shimmer 1.8s linear infinite",
      },
    },
  },
  plugins: [],
};
