import { defineConfig } from "oxlint";

export const lint = defineConfig({
  categories: {
    correctness: "error",
    perf: "warn",
  },
  env: {
    builtin: true,
  },
  options: {
    typeAware: true,
    typeCheck: true,
  },
  plugins: [
    "eslint",
    "import",
    "jsdoc",
    "node",
    "oxc",
    "promise",
    "typescript",
    "unicorn",
    "vitest",
  ],
  rules: {
    eqeqeq: ["error", "always", { null: "ignore" }],
    "sort-keys": ["error"],
    "sort-vars": ["error"],
  },
});
