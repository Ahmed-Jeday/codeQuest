import { defineConfig } from "vitest/config";

export default defineConfig({
  server: {
    proxy: {
      // user-service (voir service.md §3) : authentification / comptes.
      // Doit rester avant "/api" pour être prioritaire.
      "/api/users": {
        target: "http://localhost:8081",
        changeOrigin: true,
      },
      // course-service (voir service.md §4) : cours, leçons et exercices.
      // Doit rester avant "/api" pour être prioritaire.
      "/api/courses": {
        target: "http://localhost:8082",
        changeOrigin: true,
      },
      "/api/lessons": {
        target: "http://localhost:8082",
        changeOrigin: true,
      },
      "/api/exercises": {
        target: "http://localhost:8082",
        changeOrigin: true,
      },
      "/api/groups": {
        target: "http://localhost:8082",
        changeOrigin: true,
      },
      // academic-service (CodeCampus, port 8086) : salles, inscriptions, soumissions.
      // Doit rester avant "/api" pour être prioritaire.
      "/api/rooms": {
        target: "http://localhost:8086",
        changeOrigin: true,
      },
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
