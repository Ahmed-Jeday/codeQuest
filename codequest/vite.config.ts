import { defineConfig } from "vitest/config";

export default defineConfig({
  server: {
    proxy: {
      // Forward API calls to the local Java runner (`npm run server`).
      // Keep this in sync with PORT if you change the runner port.
      "/api": {
        target: "http://127.0.0.1:3001",
        changeOrigin: true,
      },
    },
  },
  test: {
    environment: "node",
  },
});
