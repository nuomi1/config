import { defineConfig } from "vite-plus";

import { fmt, lint } from "./src";

export default defineConfig({
  fmt,
  lint,
  pack: {
    deps: {
      neverBundle: ["oxfmt", "oxlint"],
    },
    dts: true,
    entry: {
      index: "./src/index.ts",
      oxfmt: "./src/oxfmt.ts",
      oxlint: "./src/oxlint.ts",
    },
    exports: true,
    sourcemap: true,
  },
  staged: {
    "*": "vp check --fix",
  },
});
