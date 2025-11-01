// vite.config.js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    outDir: "dist",
  },
  server: {
    proxy: {
      // Proxy Socket.io requests to your backend
      "/socket.io": {
        target: "https://digirush.chat",
        changeOrigin: true,
        ws: true, // enable websocket proxy
      },
    },
  },
});
