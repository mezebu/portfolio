import { expect, test } from "@playwright/test";

const pages = [
  { path: "/", heading: /web apps in front, solid data behind/i },
  { path: "/projects", heading: /personal projects/i },
  { path: "/contact", heading: /love to collaborate/i },
];

for (const { path, heading } of pages) {
  test(`${path} loads without errors`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });

    await page.goto(path);

    await expect(page.getByRole("heading", { level: 1 })).toHaveText(heading);
    await expect(page.getByRole("contentinfo")).toBeVisible();
    const overflows = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(overflows).toBe(false);
    expect(errors).toEqual([]);
  });
}

test("unknown addresses show the 404 page", async ({ page }) => {
  const response = await page.goto("/does-not-exist");

  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Page not found",
  );
});

test("the chosen theme is kept after a reload", async ({ page }) => {
  const body = page.locator("body");
  await page.goto("/");
  await expect(body).toHaveCSS("background-color", "rgb(234, 234, 234)");

  await page.getByRole("button", { name: "Choose theme" }).click();
  await page.getByRole("menuitem", { name: "Dark" }).click();
  await expect(body).toHaveCSS("background-color", "rgb(0, 30, 60)");

  await page.reload();
  await expect(body).toHaveCSS("background-color", "rgb(0, 30, 60)");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});

test("the services accordion works with the keyboard", async ({ page }) => {
  await page.goto("/");
  const service = page.getByRole("button", { name: /responsive design/i });
  await service.focus();

  await page.keyboard.press("Enter");
  await expect(service).toHaveAttribute("aria-expanded", "true");
  await expect(
    page.getByRole("region", { name: /responsive design/i }),
  ).toBeVisible();

  await page.keyboard.press("Enter");
  await expect(service).toHaveAttribute("aria-expanded", "false");
});

test("the menu opens, closes and navigates", async ({ page, isMobile }) => {
  await page.goto("/");
  const link = page
    .getByRole("navigation", { name: "Main" })
    .getByRole("link", { name: "Projects" });

  if (isMobile) {
    const menuButton = page.getByRole("button", { name: "Menu" });
    await menuButton.click();
    await expect(link).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(link).toBeHidden();
    await menuButton.click();
  }

  await link.click();
  await expect(page).toHaveURL("/projects");
  if (isMobile) await expect(link).toBeHidden();
});
