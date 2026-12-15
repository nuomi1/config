import { defineConfig } from "oxfmt";

export default defineConfig({
  ignorePatterns: [".agents/skills"],
  sortImports: true,
  sortPackageJson: {
    sortScripts: true,
  },
  sortTailwindcss: true,
});
