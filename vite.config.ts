import { defineConfig } from "vite-plus";

export default defineConfig({
  fmt: {},
  lint: {
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    options: { typeAware: true, typeCheck: true },
    rules: { "vite-plus/prefer-vite-plus-imports": "error" },
  },
  pack: {
    deps: {
      neverBundle: ["oxfmt", "oxlint"],
    },
    entry: {
      index: "./src/index.ts",
      oxfmt: "./src/oxfmt.ts",
      oxlint: "./src/oxlint.ts",
    },
    exports: true,
  },
  staged: {
    "*": "vp check --fix",
  },
});
