import { defineConfig } from "oxfmt";

export const fmt = defineConfig({
  ignorePatterns: [],
  jsdoc: true,
  sortImports: true,
  sortPackageJson: {
    sortScripts: true,
  },
  sortTailwindcss: true,
});
