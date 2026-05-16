import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes("node_modules")) return undefined;
          if (id.includes("react-dom") || id.includes("/react/")) return "react";
          if (id.includes("framer-motion") || id.includes("gsap") || id.includes("lenis")) {
            return "motion";
          }
          if (id.includes("swiper")) return "carousel";
          if (id.includes("react-icons")) return "icons";
          return "vendor";
        },
      },
    },
  },
  server: {
    host: "0.0.0.0",
  },
});
