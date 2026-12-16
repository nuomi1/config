import { defineConfig } from "vite-plus/pack";

export default defineConfig({
  deps: {
    neverBundle: ["oxfmt", "oxlint"],
  },
  entry: {
    oxfmt: "./oxfmt.config.ts",
    oxlint: "./oxlint.config.ts",
  },
  exports: true,
});
