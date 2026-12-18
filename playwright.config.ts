import { defineConfig, devices } from "@playwright/test";

const localURL = "http://127.0.0.1:4173";
export default defineConfig({
  testDir: "./browser-tests",
  testMatch: "**/*.browser.ts",
  forbidOnly: Boolean(process.env.CI),
  workers: 2,
  use: {
    baseURL: localURL,
    trace: "retain-on-failure",
    launchOptions: { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE },
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
  webServer: {
    command: "python3 -m http.server 4173 --bind 127.0.0.1 --directory out",
    url: localURL,
    reuseExistingServer: !process.env.CI,
  },
});
