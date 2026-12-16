import { defineConfig } from "oxfmt";

export const fmt = defineConfig({
  ignorePatterns: [".agents/skills"],
  jsdoc: true,
  sortImports: true,
  sortPackageJson: {
    sortScripts: true,
  },
  sortTailwindcss: true,
});
