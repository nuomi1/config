import { defineConfig } from "vite-plus";

import { fmt, lint } from "./src";

export default defineConfig({
  fmt,
  lint: {
    ...lint,
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    rules: {
      ...lint.rules,
      "vite-plus/prefer-vite-plus-imports": "error",
    },
  },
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
