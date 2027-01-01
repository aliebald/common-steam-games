import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    // "npm run deploy" publishes this folder
    outDir: "build"
  },
  server: {
    port: 3000,
    open: true
  }
});
