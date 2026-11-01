import { reactRouter } from "@react-router/dev/vite";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [reactRouter()],
  resolve: {
    // Mirrors the "~/*" path in tsconfig.json.
    alias: { "~": fileURLToPath(new URL("./app", import.meta.url)) },
  },
});
