module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: { navy: "#0A2A55", ink: "#06182F", brand: "#0B6FD0", sky: "#E7F0FA", paper: "#FAFBFD", line: "#D3DEEB", muted: "#4A5B73" },
      fontFamily: { display: ['"Bricolage Grotesque"', "Hind", "sans-serif"], body: ["Hind", "system-ui", "sans-serif"] },
      keyframes: { rise: { from: { opacity: 0, transform: "translateY(30px)" } } },
      animation: { rise: "rise .9s both" },
    },
  },
  plugins: [],
};
