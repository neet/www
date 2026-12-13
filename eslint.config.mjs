import { defineConfig, globalIgnores } from "eslint/config";
import nextCoreWebVitals from "eslint-config-next/core-web-vitals";
import importPlugin from "eslint-plugin-import";
import prettierRecommended from "eslint-plugin-prettier/recommended";
import simpleImportSort from "eslint-plugin-simple-import-sort";
import storybook from "eslint-plugin-storybook";
import tseslint from "typescript-eslint";

// eslint-config-next already registers the `import` plugin, so only borrow
// the rules and settings from eslint-plugin-import's presets
const { plugins: _, ...importRecommended } =
  importPlugin.flatConfigs.recommended;
const { plugins: __, ...importTypeScript } =
  importPlugin.flatConfigs.typescript;

export default defineConfig([
  globalIgnores([".next/", "storybook-static/", "next-env.d.ts"]),
  ...nextCoreWebVitals,
  importRecommended,
  {
    plugins: { "simple-import-sort": simpleImportSort },
    rules: {
      "simple-import-sort/imports": "error",
    },
  },
  {
    files: ["**/*.ts", "**/*.tsx"],
    extends: [tseslint.configs.strict, importTypeScript],
    languageOptions: {
      parserOptions: {
        project: "./tsconfig.json",
      },
    },
  },
  ...storybook.configs["flat/recommended"],
  prettierRecommended,
]);
