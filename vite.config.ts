import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Relative paths so the built site works under GitHub Pages (/fabric-demo/) and locally.
export default defineConfig({ plugins: [react()], base: "./" });
