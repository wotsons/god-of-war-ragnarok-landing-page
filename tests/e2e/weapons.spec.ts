import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";

const WCAG_TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

const cards = (page: Page) => page.locator("#armas li");
const link = (page: Page, weapon: string) =>
  page.getByRole("link", {
    name: `Saiba mais sobre o ${weapon} (site externo)`,
  });

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("keeps the text clear of the picture below 1280px", async ({ page }) => {
  for (const width of [320, 390, 768, 1279]) {
    await page.setViewportSize({ width, height: 900 });

    // Boxes are read one by one, so retry until the resize has settled.
    await expect(async () => {
      for (const card of await cards(page).all()) {
        const text = (await card
          .locator("div")
          .filter({ has: page.locator("h3") })
          .first()
          .boundingBox())!;
        const art = (await card.locator("img").boundingBox())!;
        const apart =
          art.y + art.height <= text.y + 1 || text.x + text.width <= art.x + 1;
        expect(apart, `at ${width}px`).toBe(true);
      }
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBe(width);
    }).toPass();
  }
});

test("keeps the picture against the right edge, where its file is cut", async ({
  page,
}) => {
  for (const width of [390, 768, 1280]) {
    await page.setViewportSize({ width, height: 900 });

    // Boxes are read one by one, so retry until the resize has settled.
    await expect(async () => {
      for (const card of await cards(page).all()) {
        const outer = (await card.boundingBox())!;
        const art = (await card.locator("img").boundingBox())!;
        expect(art.x + art.width).toBeCloseTo(outer.x + outer.width, 0);
      }
    }).toPass();
  }
});

test("keeps every heading and button inside its card", async ({ page }) => {
  for (const width of [320, 1280, 1920]) {
    await page.setViewportSize({ width, height: 900 });

    // Boxes are read one by one, so retry until the resize has settled.
    await expect(async () => {
      for (const card of await cards(page).all()) {
        const outer = (await card.boundingBox())!;
        for (const part of [card.locator("h3"), card.locator("a")]) {
          const box = (await part.boundingBox())!;
          expect(box.y).toBeGreaterThanOrEqual(outer.y);
          expect(box.y + box.height).toBeLessThanOrEqual(
            outer.y + outer.height,
          );
          expect(box.x + box.width).toBeLessThanOrEqual(outer.x + outer.width);
        }
      }
    }).toPass();
  }
});

test("reaches both buttons by keyboard, in order", async ({ page }) => {
  await link(page, "machado").focus();
  await expect(link(page, "machado")).toHaveCSS("outline-style", "solid");

  await page.keyboard.press("Tab");

  await expect(link(page, "arco")).toBeFocused();
});

test("has no accessibility violations", async ({ page }) => {
  const results = await new AxeBuilder({ page })
    .include("#armas")
    .withTags(WCAG_TAGS)
    .analyze();

  expect(results.violations).toEqual([]);
});

test.describe("desktop layout", () => {
  test.skip(({ viewport }) => viewport!.width < 1280, "stacked below 1280px");

  test("matches the design measures at 1920px", async ({ page }) => {
    for (const [index, card] of (await cards(page).all()).entries()) {
      const box = (await card.boundingBox())!;
      expect(box.x).toBeCloseTo(200 + index * (752 + 16), 0);
      expect(box.width).toBeCloseTo(752, 0);
      expect(box.height).toBeCloseTo(520, 0);

      // Anchored to the bottom right corner, at the file's own size.
      const art = (await card.locator("img").boundingBox())!;
      expect(art.x + art.width).toBeCloseTo(box.x + box.width, 0);
      expect(art.y + art.height).toBeCloseTo(box.y + box.height, 0);
      expect(art.width).toBeCloseTo([296, 337][index]!, 0);
    }
  });
});
