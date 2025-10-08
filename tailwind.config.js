/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#F5F5F5",
        white: "#FFFFFF",
        blue: { DEFAULT: "#1677FF", hover: "#1d4ed8" },
        gray: "#D9D9D9",
        error: "#FF4D4F",
        text: { primary: "#000000E0", secondary: "#00000040" },
        icon: "#00000073",
        button: { disabled: "#0000000A" },
      },
      boxShadow: {
        input: "0 0 0 2px #0591FF1A",
        button: "0 2px 0 0 #0591FF1A",
      },
      width: {
        form: "440px",
        field: "376px",
        "input-secondary": "52px",
      },
      height: {
        "input-secondary": "60px",
      },
    },
  },
  plugins: [],
};
