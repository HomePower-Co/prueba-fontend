/** @type {import('tailwindcss').Config} */
// tailwind.config.js
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}" // Para tus pantallas y componentes
  ],
  presets: [require("nativewind/preset")],
  // ... el resto de tu configuración
};
