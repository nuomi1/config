import { defineConfig } from "oxlint";

export const lint = defineConfig({
  categories: {
    correctness: "error",
    perf: "warn",
  },
  env: {
    builtin: true,
  },
  ignorePatterns: [],
  jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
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
    "import/consistent-type-specifier-style": ["error", "prefer-top-level"],
    "import/no-duplicates": "error",
    "sort-imports": ["error", { ignoreDeclarationSort: true }],
    "sort-keys": ["error"],
    "sort-vars": ["error"],
    "typescript/consistent-type-imports": [
      "error",
      { fixStyle: "separate-type-imports", prefer: "type-imports" },
    ],
    "vite-plus/prefer-vite-plus-imports": "error",
  },
});
