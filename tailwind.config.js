module.exports = {
  content: [
    `./src/pages/**/*.{js,jsx,ts,tsx}`,
    `./src/components/**/*.{js,jsx,ts,tsx}`,
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
      colors: {
        black: "#001429",
        "midnight-blue": {
          DEFAULT: "#002D70",
          50: "#E0EDFF",
          100: "#B7D4FF",
          200: "#66A3FF",
          300: "#1473FF",
          400: "#004EC2",
          500: "#002D70",
          600: "#002966",
          700: "#00255C",
          800: "#002151",
          900: "#001D47",
          950: "#001B42",
        },
        "dodger-blue": {
          DEFAULT: "#1AB3F1",
          50: "#C7ECFC",
          100: "#B4E6FA",
          200: "#8DD9F8",
          300: "#67CDF6",
          400: "#40C0F3",
          500: "#1AB3F1",
          600: "#0C91C7",
          700: "#096A92",
          800: "#06445D",
          900: "#021D28",
          950: "#010A0E",
        },
      },
    },
  },
  variants: {},
  plugins: [
    require("@tailwindcss/typography"),
    require("@tailwindcss/aspect-ratio"),
    require("@tailwindcss/forms"),
  ],
}
