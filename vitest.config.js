import { configDefaults, defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    exclude: [...configDefaults.exclude, ".working/**", "templates/**"],
    testTimeout: 30000,
  },
});
