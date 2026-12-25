import { resolve } from "node:path";
import { defineConfig } from "vite";

const root = import.meta.dirname;

export default defineConfig({
  base: "/atomic-words-site-v2/",
  build: {
    rollupOptions: {
      input: {
        home: resolve(root, "index.html"),
        features: resolve(root, "features/index.html"),
        download: resolve(root, "download/index.html"),
      },
    },
  },
});
