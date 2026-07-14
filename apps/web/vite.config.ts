import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// API_HOST lets the proxy target reach the api service by its Docker Compose
// service name ("api") instead of localhost when running in a container.
const apiHost = process.env.API_HOST ?? "localhost";
const apiPort = process.env.PORT ?? 3000;

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    proxy: {
      "/health": {
        target: `http://${apiHost}:${apiPort}`,
      },
    },
  },
});
