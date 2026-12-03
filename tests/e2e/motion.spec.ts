import { expect, type Page, test } from "@playwright/test";

test.use({ contextOptions: { reducedMotion: "no-preference" } });

const hidden = (page: Page) => page.locator('[data-reveal-state="hidden"]');

/** Scrolls the way a reader does, so every section passes through. */
async function readThrough(page: Page) {
  const height = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y <= height; y += 300) {
    await page.evaluate((top) => window.scrollTo(0, top), y);
    await page.waitForTimeout(30);
  }
}

test("reveals every section while scrolling, without moving the layout", async ({
  page,
}) => {
  await page.goto("/", { waitUntil: "networkidle" });
  await expect(hidden(page).first()).toBeAttached();
  await expect(page.locator("#armas h2")).toHaveCSS("opacity", "0");
  await page.evaluate(() => {
    const seen = window as unknown as { shift: number };
    seen.shift = 0;
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        seen.shift += (entry as unknown as { value: number }).value;
      }
    }).observe({ type: "layout-shift", buffered: true });
  });

  await readThrough(page);

  await expect(hidden(page)).toHaveCount(0);
  await expect(page.locator("#armas h2")).toHaveCSS("opacity", "1");
  const shift = await page.evaluate(
    () => (window as unknown as { shift: number }).shift,
  );
  expect(shift).toBeLessThan(0.1);
});

test("reveals what receives the keyboard focus", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  const link = page.getByRole("link", { name: /Saiba mais sobre o arco/ });
  await expect(hidden(page).first()).toBeAttached();

  await link.focus();

  await expect(page.locator("#armas li").last()).toHaveCSS("opacity", "1");
});

test("never hides the title of the hero", async ({ page }) => {
  await page.goto("/", { waitUntil: "commit" });

  await expect(page.getByRole("heading", { level: 1 })).toHaveCSS(
    "opacity",
    "1",
  );
});

test("hides nothing under reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/", { waitUntil: "networkidle" });

  await expect(hidden(page)).toHaveCount(0);
  await expect(page.locator("#armas h2")).toHaveCSS("opacity", "1");
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("shows the whole page", async ({ page }) => {
    await page.goto("/");

    await expect(hidden(page)).toHaveCount(0);
    await expect(page.locator("#armas h2")).toHaveCSS("opacity", "1");
  });
});

test.describe("under the pointer", () => {
  test.skip(({ viewport }) => viewport!.width < 1280, "needs a pointer");

  test("keeps the enlarged weapons inside their cards", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" });
    await readThrough(page);

    for (const card of await page.locator("#armas li").all()) {
      await card.hover();
      await expect(card.locator("img")).toHaveCSS("scale", "1.04");
      const outer = (await card.boundingBox())!;
      const art = (await card.locator("img").boundingBox())!;
      expect(art.y).toBeGreaterThanOrEqual(outer.y);
    }
  });

  test("never gives the heroes list a scroll while hovering", async ({
    page,
  }) => {
    await page.goto("/", { waitUntil: "networkidle" });
    await readThrough(page);
    const list = page.getByRole("group", { name: "Lista de heróis" });

    for (const width of [1280, 1920]) {
      await page.setViewportSize({ width, height: 900 });
      for (const card of await page.locator("#herois li").all()) {
        await card.hover();
        await expect(card.locator("img")).toHaveCSS("scale", "1.08");
        expect(
          await list.evaluate((element) => [
            element.scrollWidth - element.clientWidth,
            element.scrollHeight - element.clientHeight,
          ]),
        ).toEqual([0, 0]);
      }
    }
  });

  test("grows the hero and the thumbnail", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" });
    for (const [item, picture] of [
      ["#herois li", "img"],
      ["#reino-nordico button", "img"],
      ["#armas li", "img"],
    ] as const) {
      const target = page.locator(item).first();
      await target.hover();

      await expect(target.locator(picture)).not.toHaveCSS("scale", "none");
    }
  });
});
