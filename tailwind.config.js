/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef6ff",
          100: "#d9eaff",
          200: "#bcd9ff",
          300: "#8fc1ff",
          400: "#5ea0ff",
          500: "#397dff",
          600: "#245ff3",
          700: "#1f4bd9",
          800: "#203fb0",
          900: "#223888",
        },
        surface: "#f4f7fb",
        ink: "#152033",
      },
      boxShadow: {
        soft: "0 20px 45px rgba(21, 32, 51, 0.08)",
      },
      fontFamily: {
        sans: ["Poppins", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        mesh:
          "radial-gradient(circle at top left, rgba(57, 125, 255, 0.18), transparent 30%), radial-gradient(circle at top right, rgba(34, 56, 136, 0.18), transparent 35%), linear-gradient(180deg, #f7faff 0%, #eef3f9 100%)",
      },
    },
  },
  plugins: [],
};

