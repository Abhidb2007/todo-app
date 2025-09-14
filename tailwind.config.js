// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",   // ✅ scans all React files
  ],
  theme: {
    extend: {},  // ✅ you can add custom colors, fonts, spacing here later
  },
  plugins: [],   // ✅ add plugins like forms, typography if needed
};
