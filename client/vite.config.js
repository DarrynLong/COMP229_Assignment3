// vite.config.js - Vite config with the React plugin and the API proxy to the backend
// Author: Darryn
// Centennial College - Fall 2026

//=============================================================
//                          IMPORTS
//=============================================================

// import the path helpers, Vite & the React plugin
import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

// path to the backend folder
const backendDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../backend");


//=============================================================
//                           CONFIG
//=============================================================

// build the Vite config for the current mode
export default defineConfig(({ mode }) => {
  // read only PORT from backend/.env to find where the API runs
  const { PORT } = loadEnv(mode, backendDir, "PORT");

  // send /api requests from the dev server to the backend, and write a build manifest
  return {
    plugins: [react()],
    server: {
      proxy: {
        "/api": `http://localhost:${PORT || 3000}`,
      },
    },
    build: {
      manifest: true,
    },
  };
});
