import { type Page, expect, test } from "@playwright/test";

const fill = async (page: Page) => {
  await page.goto("/contact");
  await page.getByLabel("Your name").fill("Sample Ada");
  await page.getByLabel("Email address").fill("ada@example.com");
  await page.getByLabel("What is it about?").selectOption("order");
  await page.getByLabel("Your message").fill("Jollof & plantain <3");
};

test("a message is sent exactly as typed, then confirmed", async ({ page }) => {
  await fill(page);
  const sent = page.waitForRequest((r) => r.method() === "POST" && r.url().endsWith("/site/submissions/contact"));
  await page.getByRole("button", { name: "Send message" }).click();
  expect((await sent).postDataJSON()).toEqual({
    name: "Sample Ada", email: "ada@example.com", topic: "order", message: "Jollof & plantain <3", marketingConsent: false, website: "",
  });
  await expect(page.getByRole("heading", { name: "Call ended. We heard you." })).toBeFocused();
  expect(page.url()).not.toContain("ada");
});

test("mistakes are explained beside the field, and nothing is sent", async ({ page }) => {
  let sent = 0;
  page.on("request", (r) => { if (r.url().includes("/site/submissions/")) sent += 1; });
  await page.goto("/contact");
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByText("Enter your name")).toBeVisible();
  await expect(page.getByLabel("Your name")).toBeFocused();
  await page.getByLabel("Your name").fill("Ada");
  await expect(page.getByText("Enter your name")).toBeHidden();
  expect(sent).toBe(0);
});

for (const [what, reply] of [["the connection drops", null], ["the server fails", { status: 500, json: { error: "x" } }]] as const) {
  test(`when ${what}, the words stay and trying again works`, async ({ page }) => {
    await fill(page);
    await page.route("**/site/submissions/contact", (route) => (reply ? route.fulfill(reply) : route.abort()));
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.getByRole("alert")).toContainText("Your message is still here");
    await expect(page.getByLabel("Your message")).toHaveValue("Jollof & plantain <3");
    await page.unroute("**/site/submissions/contact");
    await page.getByRole("button", { name: "Try again" }).click();
    await expect(page.getByRole("heading", { name: "Call ended. We heard you." })).toBeVisible();
  });
}

test("a problem only the server can see lands on the right field", async ({ page }) => {
  await fill(page);
  await page.route("**/site/submissions/contact", (r) => r.fulfill({ status: 400, json: { error: "Use another email address", field: "email" } }));
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByText("Use another email address")).toBeVisible();
  await expect(page.getByLabel("Email address")).toBeFocused();
});

test("feedback can be given with the keyboard", async ({ page }) => {
  await page.goto("/feedback");
  await page.getByRole("radio", { name: /I suffered/ }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("radio", { name: /Hmm/ })).toBeChecked();
});

for (const [path, button] of [["/waitlist", "Join the waitlist"], ["/vendors", "Apply to sell"], ["/riders", "Apply to ride"]] as const) {
  test(`${path} checks its answers`, async ({ page }) => {
    await page.goto(path);
    await page.getByRole("button", { name: button }).click();
    await expect(page.locator("[aria-invalid=true]").first()).toBeFocused();
  });
}
