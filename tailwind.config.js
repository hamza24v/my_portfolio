/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0a0e13",
        deep: "#101822",
        panel: "#16202c",
        paper: "#f6f2ea",
        sand: "#ebe4d6",
        char: "#1a2129",
        stone: "#434b55",
        mist: "#b6c1cc",
        amber: "#f0b34a",
        mint: "#58d6a9",
        pine: "#11503d",
      },
      fontFamily: {
        display: ['"Fraunces Variable"', "Georgia", "serif"],
        sans: ['"Inter Variable"', "system-ui", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"],
      },
    },
  },
  plugins: [],
};
