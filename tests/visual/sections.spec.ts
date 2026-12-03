import { expect, test } from "@playwright/test";

const SECTIONS = {
  hero: "main > section:first-of-type",
  herois: "#herois",
  "reino-nordico": "#reino-nordico",
  armas: "#armas",
  rodape: "footer",
};

test.beforeEach(async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  // Loads the lazy images without scrolling to them, which would also move the
  // heroes slide away from its first card.
  await page.evaluate(async () => {
    for (const image of document.images) {
      if (!image.checkVisibility()) continue;
      image.loading = "eager";
      await image.decode().catch(() => {});
    }
    await document.fonts.ready;
  });
});

test("header", async ({ page }) => {
  await expect(page.locator("body header").first()).toHaveScreenshot(
    "header.png",
  );
});

for (const [name, selector] of Object.entries(SECTIONS)) {
  test(name, async ({ page }) => {
    await expect(page.locator(selector)).toHaveScreenshot(`${name}.png`);
  });
}
