import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: "frontend/dist",
    assetsDir: "frontend/assets",
    sourcemap: true
  },
});
