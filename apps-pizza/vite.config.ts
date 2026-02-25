import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

const INPUT = process.env.INPUT;
if (!INPUT) throw new Error("INPUT env variable is not set");

export default defineConfig({
  root: "src",  // ← Vite root = src/
  plugins: [viteSingleFile()],
  build: {
    rollupOptions: { input: INPUT },
    outDir: "../dist",  // ← відносно root
    emptyOutDir: false,
  },
});