import { defineConfig, devices } from "@playwright/test";

const baseURL = "http://127.0.0.1:3100";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: "list",
  use: {
    baseURL,
    // The Chrome already on the machine, so there is no browser to download
    channel: "chrome",
    trace: "retain-on-failure",
  },
  projects: [
    { name: "desktop", use: devices["Desktop Chrome"] },
    { name: "phone", use: devices["Pixel 7"] },
  ].map(({ name, use }) => ({ name, use: { ...use, channel: "chrome" } })),
  webServer: {
    command:
      "npm run build && npm run start -- --hostname 127.0.0.1 --port 3100",
    url: baseURL,
    timeout: 120_000,
    // Fake values, so a test can never send a real message
    env: {
      NEXT_PUBLIC_SERVICE_ID: "test-service",
      NEXT_PUBLIC_TEMPLETE_ID: "test-template",
      NEXT_PUBLIC_USER_ID: "test-key",
    },
  },
});
