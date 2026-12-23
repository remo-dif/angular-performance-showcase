import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  testMatch: process.env["BENCHMARK_ORDERS_GRID"] === "1"
    ? "**/orders-grid.benchmark.ts"
    : process.env["BENCHMARK_PAGINATION"] === "1"
    ? "**/product-pagination.benchmark.ts"
    : process.env["BENCHMARK_SEARCH"] === "1"
    ? "**/product-search.benchmark.ts"
    : process.env["BENCHMARK_CACHE"] === "1"
      ? "**/http-cache.benchmark.ts"
      : "**/interactions.benchmark.ts",
  timeout: 600_000,
  workers: 1,
  use: {
    ...devices["Desktop Chrome"],
    baseURL: process.env["BENCHMARK_URL"],
    launchOptions: { executablePath: process.env["CHROME_PATH"] },
  },
});
