import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";

// Served from the apex domain root by Apache, so base stays "/".
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    // Bind to all interfaces so the container's port mapping reaches the host.
    host: true,
    port: 5173,
    strictPort: true,
    watch: {
      // Windows bind mounts do not forward inotify events into the Linux
      // container, so file watching has to poll or HMR silently stops firing.
      usePolling: true,
      interval: 300,
    },
  },
  build: {
    // Screenshots are referenced from src/assets, so keep inlining off to
    // guarantee every image gets a hashed, cacheable URL of its own.
    assetsInlineLimit: 0,
  },
});
