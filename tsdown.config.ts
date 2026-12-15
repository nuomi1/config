import { defineConfig } from "tsdown";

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
