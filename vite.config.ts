import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// For GitHub Pages the site is served from /<repo>/, so use that base in
// production builds. Local dev stays at "/".
export default defineConfig(({ mode }) => ({
  plugins: [react()],
  base: mode === "production" ? "/portfolio/" : "/",
}));
