import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { seoPlugin } from "./seo.config.js";

export default defineConfig({
  base: "./",
  plugins: [react(), seoPlugin()],
});
