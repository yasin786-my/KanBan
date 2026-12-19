import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Plugins: react lets Vite understand JSX, tailwindcss turns classes into CSS.
export default defineConfig({
  plugins: [react(), tailwindcss()],
});
