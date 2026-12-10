import { readFileSync, writeFileSync } from "node:fs";
import { defineConfig } from "tsup";

function prependUseClient(file: string) {
  const content = readFileSync(file, "utf8");
  if (!content.startsWith('"use client"') && !content.startsWith("'use client'")) {
    writeFileSync(file, `"use client";\n${content}`);
  }
}

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm", "cjs"],
  dts: true,
  sourcemap: true,
  clean: true,
  splitting: false,
  treeshake: true,
  external: ["react", "react-dom"],
  esbuildOptions(options) {
    options.jsx = "automatic";
  },
  async onSuccess() {
    prependUseClient("dist/index.js");
    prependUseClient("dist/index.cjs");
  },
});
