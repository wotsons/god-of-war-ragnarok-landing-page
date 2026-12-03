import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const WCAG_TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("renders the page in Brazilian Portuguese", async ({ page }) => {
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});

test("has no automatically detectable WCAG violations", async ({ page }) => {
  // Below 1280px the heroes list only becomes focusable once hydrated.
  if (page.viewportSize()!.width < 1280) {
    await expect(
      page.getByRole("group", { name: "Lista de heróis" }),
    ).toHaveAttribute("tabindex", "0");
  }

  const { violations } = await new AxeBuilder({ page })
    .withTags(WCAG_TAGS)
    .analyze();

  expect(violations).toEqual([]);
});

test("does not scroll horizontally at 320px", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });

  const overflow = await page.evaluate(
    () =>
      document.documentElement.scrollWidth -
      document.documentElement.clientWidth,
  );

  expect(overflow).toBeLessThanOrEqual(0);
});

test("offers an image for shared links", async ({ page, request }) => {
  await page.goto("/");
  const meta = page.locator('meta[property="og:image"]');
  const url = new URL((await meta.getAttribute("content"))!);

  expect((await request.get(url.pathname + url.search)).ok()).toBe(true);
});
