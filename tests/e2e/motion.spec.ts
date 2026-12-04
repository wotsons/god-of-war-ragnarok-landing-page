import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";

test.use({ contextOptions: { reducedMotion: "no-preference" } });

const hidden = (page: Page) => page.locator('[data-reveal-state="hidden"]');

/** Scrolls the way a reader does, so every section passes through. */
async function readThrough(page: Page) {
  const height = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y <= height; y += 300) {
    // Instant: the page glides by default, and would lag behind the loop.
    await page.evaluate(
      (top) => window.scrollTo({ top, behavior: "instant" }),
      y,
    );
    // Two frames, so the observers have run; WebKit can be slow to draw one.
    await page.evaluate(
      () =>
        new Promise((done) =>
          requestAnimationFrame(() => requestAnimationFrame(done)),
        ),
    );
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

  test("never gives the heroes list a vertical scroll while hovering", async ({
    page,
  }) => {
    await page.goto("/", { waitUntil: "networkidle" });
    await readThrough(page);
    const list = page.getByRole("group", { name: "Lista de heróis" });

    for (const width of [1280, 1920]) {
      await page.setViewportSize({ width, height: 900 });
      // Instant, so the pointer does not chase a page that is still gliding.
      await list.evaluate((element) =>
        element.scrollIntoView({ behavior: "instant", block: "center" }),
      );
      // Only cards already in view: hovering another would scroll the list.
      // Whichever hero they are, repeats included.
      const inView = () =>
        list.evaluate((element) => {
          const box = element.getBoundingClientRect();
          return [...element.querySelectorAll("li")].flatMap((card, index) => {
            const { left, right } = card.getBoundingClientRect();
            return left >= box.left - 1 && right <= box.right + 1
              ? [index]
              : [];
          });
        });
      await expect.poll(async () => (await inView()).length).toBe(3);

      for (const index of await inView()) {
        const card = list.locator("li").nth(index);
        await card.hover();
        await expect(card.locator("img")).toHaveCSS("scale", "1.08");
        expect(
          await list.evaluate((element: HTMLElement) => [
            element.scrollHeight - element.clientHeight,
            // The list slides by design; its scrollbar never shows.
            element.offsetHeight - element.clientHeight,
            document.documentElement.scrollWidth - window.innerWidth,
          ]),
        ).toEqual([0, 0, 0]);
      }
    }
  });

  test("grows the hero and the thumbnail", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" });
    for (const [item, picture] of [
      ["#herois li:not([aria-hidden])", "img"],
      ["#reino-nordico button", "img"],
      ["#armas li", "img"],
    ] as const) {
      const target = page.locator(item).first();
      await target.hover();

      await expect(target.locator(picture)).not.toHaveCSS("scale", "none");
    }
  });
});

test("glides to the section of an in-page link", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  const target = page.getByRole("contentinfo");

  await expect(page.locator("html")).toHaveCSS("scroll-behavior", "smooth");
  await page.getByRole("link", { name: "Saiba mais", exact: true }).click();
  await expect(page.locator("#herois h2")).toBeInViewport();
  await expect(target).not.toBeInViewport();
});

test("slides the mobile menu in", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/", { waitUntil: "networkidle" });

  await page.getByRole("button", { name: "Abrir menu" }).click();
  const panel = page.getByRole("dialog", { name: "Menu" });

  await expect(panel).toHaveCSS("transition-duration", "0.4s");
  await expect(panel).toHaveCSS("opacity", "1");
});

test("fades the media dialogs in and out", async ({ page, browserName }) => {
  await page.goto("/", { waitUntil: "networkidle" });

  await page
    .getByRole("button", { name: /^Ampliar/ })
    .first()
    .click();
  const dialog = page.locator("dialog[open]");
  await expect(dialog).toHaveCSS("transition-duration", "0.4s");
  await expect(dialog).toHaveCSS("opacity", "1");

  const leaving = page.locator("#reino-nordico dialog");
  await page.keyboard.press("Escape");
  // Still on screen, with its picture, while it fades. Only Chromium animates a
  // closing dialog; the others hide it at once.
  if (browserName === "chromium") {
    await expect(leaving.locator("img")).toBeVisible({ timeout: 100 });
  }
  await expect(leaving).toBeHidden();
});

test.describe("hero atmosphere", () => {
  const layers = "[data-atmosphere]";
  const states = (page: Page) =>
    page
      .locator(layers)
      .evaluateAll((items) =>
        items.map((item) => getComputedStyle(item).animationPlayState),
      );

  test("snows until paused from the keyboard", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" });
    const pause = page.getByRole("checkbox", { name: "Pausar atmosfera" });

    expect(await states(page)).toEqual(["running", "running", "running"]);
    await pause.focus();
    await page.keyboard.press("Space");

    await expect(pause).toBeChecked();
    expect(await states(page)).toEqual(["paused", "paused", "paused"]);
  });

  test("lets the artwork lag behind while scrolling", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" });
    const supported = await page.evaluate(() =>
      CSS.supports("animation-timeline: scroll()"),
    );
    test.skip(!supported, "no scroll timelines: the artwork stays still");
    const art = page.locator("picture").first();

    await page.evaluate(() =>
      window.scrollTo({ top: 300, behavior: "instant" }),
    );

    await expect(art).not.toHaveCSS("translate", /^(none|0px)$/);
  });

  test("is absent under reduced motion", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");

    await expect(page.locator(layers).first()).toBeHidden();
    await expect(
      page.getByRole("checkbox", { name: "Pausar atmosfera" }),
    ).toHaveCount(0);
  });

  test("keeps the page free of accessibility violations", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" });

    const { violations } = await new AxeBuilder({ page })
      .include('section[aria-labelledby="hero-title"]')
      .analyze();

    expect(violations).toEqual([]);
  });
});
