import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import site from "./src/config/siteSettings.json";

const escapeHtml = (value: string) => value.replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char] ?? char));

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), {
    name: "portfolio-site-metadata",
    transformIndexHtml: {
      order: "pre",
      handler(html) {
        return html
          .replace("<html lang=\"en\">", `<html lang="${escapeHtml(site.locale)}">`)
          .replace("<title>Portfolio</title>", `<title>${escapeHtml(site.name)} | ${escapeHtml(site.title)}</title>`)
          .replace('content="Developer portfolio"', `content="${escapeHtml(site.description)}"`)
          .replace('href="/favicon-placeholder.svg"', `href="/${escapeHtml(site.favicon || "favicon-placeholder.svg")}"`);
      },
    },
  }],
  base: site.basePath,
  publicDir: site.assetDirectory,
  build: {
    outDir: "dist",
    // Increase warning threshold so we can focus on meaningful bundle sizes in this project
    chunkSizeWarningLimit: 1500, // in KB
    rollupOptions: {
      output: {
        // Simple manual chunking to split major vendors and keep the main chunk smaller.
        manualChunks(id) {
          if (id.includes("node_modules")) {
            if (id.includes("framer-motion")) return "vendor_framer-motion";
            if (id.includes("react")) return "vendor_react";
            // put large UI libs like lodash / date-fns in their own chunk if detected
            if (id.includes("lodash")) return "vendor_lodash";
            return "vendor_misc";
          }
        },
      },
    },
  },
});
