export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      boxShadow: {
        soft: "0 20px 60px rgba(15, 23, 42, 0.18)",
      },
      backgroundImage: {
        hero: "radial-gradient(circle at top, rgba(59, 130, 246, 0.18), transparent 45%), radial-gradient(circle at bottom right, rgba(56, 189, 248, 0.14), transparent 30%)",
      },
    },
  },
  plugins: [],
};
