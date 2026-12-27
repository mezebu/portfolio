import { expect, test, type Page } from "@playwright/test";

/** Answers in place of EmailJS, so nothing is ever sent */
const mockEmailJs = async (page: Page, status: number) => {
  const requests: string[] = [];
  await page.route("https://api.emailjs.com/**", async (route) => {
    requests.push(route.request().postData() ?? "");
    await route.fulfill({
      status,
      headers: { "access-control-allow-origin": "*" },
      body: status === 200 ? "OK" : "Simulated failure",
    });
  });
  return requests;
};

const fillForm = async (page: Page) => {
  await page.goto("/contact");
  await page.getByRole("textbox", { name: "Name" }).fill("Test Visitor");
  await page
    .getByRole("textbox", { name: "Email" })
    .fill("visitor@example.com");
  await page
    .getByRole("textbox", { name: "Message" })
    .fill("Hello from a test");
};

test("a sent message clears the form", async ({ page }) => {
  const requests = await mockEmailJs(page, 200);
  await fillForm(page);
  await page.getByRole("button", { name: "Send" }).click();

  await expect(page.getByText("Message sent successfully")).toBeVisible();
  await expect(page.getByRole("textbox", { name: "Message" })).toHaveValue("");
  expect(requests).toHaveLength(1);
  expect(requests[0]).toContain("Hello from a test");
});

test("a failed message keeps what was typed", async ({ page }) => {
  await mockEmailJs(page, 500);
  await fillForm(page);
  await page.getByRole("button", { name: "Send" }).click();

  await expect(page.getByText(/error sending your message/i)).toBeVisible();
  await expect(page.getByRole("textbox", { name: "Message" })).toHaveValue(
    "Hello from a test",
  );
  await expect(page.getByRole("button", { name: "Send" })).toBeEnabled();
});

test("an empty form is not sent", async ({ page }) => {
  const requests = await mockEmailJs(page, 200);
  await page.goto("/contact");
  await page.getByRole("button", { name: "Send" }).click();

  await expect(page.getByRole("textbox", { name: "Name" })).toBeFocused();
  expect(requests).toHaveLength(0);
});
