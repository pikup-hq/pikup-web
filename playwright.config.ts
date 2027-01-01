import { defineConfig, devices } from "@playwright/test";

const PORT = Number(process.env.TEST_PORT) || 4173;
// CI installs Playwright's own browser. Laptops use the Chrome that is already there.
const channel = process.env.CI ? undefined : "chrome";

export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  workers: 3,
  forbidOnly: !!process.env.CI,
  reporter: "list",
  use: { baseURL: `http://localhost:${PORT}`, channel, trace: "retain-on-failure" },
  projects: [
    { name: "phone", use: { ...devices["Pixel 7"], channel } },
    { name: "laptop", use: { ...devices["Desktop Chrome"], channel } },
  ],
  // Tests run against the built site. Run "npm run build:test" first.
  webServer: [
    { command: "node scripts/stub-api.mjs", port: 4174, reuseExistingServer: false },
    { command: "npm run preview", env: { PORT: String(PORT) }, port: PORT, reuseExistingServer: false },
  ],
});
