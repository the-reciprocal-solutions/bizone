import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { seoPlugin, siteCheckPlugin } from "./vite.plugins.js";

export default defineConfig({
  base: "./",
  plugins: [react(), seoPlugin(), siteCheckPlugin()],
});
