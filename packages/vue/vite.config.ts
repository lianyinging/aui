import { resolve } from "node:path";
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import dts from "vite-plugin-dts";

export default defineConfig({
  plugins: [
    vue(),
    dts({
      include: ["src"],
      outDir: "dist",
      insertTypesEntry: true,
      rollupTypes: true,
    }),
  ],
  build: {
    lib: {
      entry: resolve(__dirname, "src/index.ts"),
      name: "AuiVue",
      formats: ["es", "cjs"],
      fileName: (format) => (format === "es" ? "aui-vue.js" : "aui-vue.cjs"),
    },
    rollupOptions: {
      external: ["vue"],
      output: {
        assetFileNames: "aui-vue.[ext]",
        globals: { vue: "Vue" },
      },
    },
    cssCodeSplit: false,
    sourcemap: true,
    emptyOutDir: true,
  },
});
