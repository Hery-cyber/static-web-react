import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

const projectRoot = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
  cacheDir: ".vite-cache",
  publicDir: false,
  plugins: [
    {
      name: "serve-public-index-at-root",
      configureServer(server) {
        server.middlewares.use((request, _response, next) => {
          if (request.url === "/") {
            request.url = "/public/index.html";
          }
          next();
        });
      },
    },
  ],
  build: {
    outDir: "dist",
    emptyOutDir: true,
    rollupOptions: {
      input: resolve(projectRoot, "public/index.html"),
    },
  },
});
