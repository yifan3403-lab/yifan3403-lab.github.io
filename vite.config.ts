import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import { resolve, dirname } from "path"
import { fileURLToPath } from "url"

const __dirname = dirname(fileURLToPath(import.meta.url))

// base "./" keeps every link and asset relative, so the site works on Vercel,
// Netlify or a GitHub Pages sub-path without changes.
export default defineConfig({
  base: "./",
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        work: resolve(__dirname, "index.html"),
        about: resolve(__dirname, "about/index.html"),
        offHours: resolve(__dirname, "off-hours/index.html"),
        weilan: resolve(__dirname, "weilan-planet/index.html"),
      },
    },
  },
})
