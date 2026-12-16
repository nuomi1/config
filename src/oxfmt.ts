import { defineConfig } from "oxfmt";

export const fmt = defineConfig({
  ignorePatterns: [".agents/skills"],
  sortImports: true,
  sortPackageJson: {
    sortScripts: true,
  },
  sortTailwindcss: true,
});
