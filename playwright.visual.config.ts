import { defineConfig, devices } from "@playwright/test";

import base from "./playwright.config";

/**
 * Screenshots of each section at the four widths of the spec. Baselines only
 * match inside the container: run through `pnpm test:visual`.
 */
export default defineConfig({
  ...base,
  testDir: "./tests/visual",
  snapshotPathTemplate: "{testDir}/__screenshots__/{projectName}/{arg}{ext}",
  // A missing baseline is a failure, not something to record in passing.
  updateSnapshots: "none",
  // The default tolerance lets a changed brand color through. The container
  // renders the same every time, so almost none is needed.
  expect: { toHaveScreenshot: { threshold: 0.02 } },
  projects: [390, 768, 1280, 1920].map((width) => ({
    name: `${width}`,
    use: { ...devices["Desktop Chrome"], viewport: { width, height: 900 } },
  })),
});
