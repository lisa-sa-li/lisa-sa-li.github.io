import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import projectContent from "./content-plugin.ts";

export default defineConfig({
    plugins: [projectContent(), react()],
    build: {
        outDir: "dist",
        // Keep hashed bundles away from /Assets, which holds the site's own files.
        assetsDir: "static",
    },
});
