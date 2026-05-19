import { expect, test } from "@playwright/test";

test("landing and map render without framework errors", async ({ page }) => {
  const consoleErrors = [];

  page.on("console", (message) => {
    if (message.type() === "error") {
      consoleErrors.push(message.text());
    }
  });

  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "CleanBengaluru" })
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: /Report an issue/i }).first()
  ).toBeVisible();
  await expect(page.locator(".vite-error-overlay")).toHaveCount(0);

  await page.goto("/map");
  await expect(page.getByRole("heading", { name: /See every report/i })).toBeVisible();
  await expect(page.locator(".leaflet-container")).toBeVisible();

  const blockingErrors = consoleErrors.filter(
    (message) => !message.includes("Failed to load resource")
  );
  expect(blockingErrors).toEqual([]);
});
