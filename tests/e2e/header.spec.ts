import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";

const WCAG_TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

const BUY = "Compre Agora (site externo)";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("skips to the content with the keyboard", async ({ page }) => {
  const skipLink = page.getByRole("link", { name: "Pular para o conteúdo" });

  await page.keyboard.press("Tab");
  await expect(skipLink).toBeFocused();
  await expect(skipLink).toBeInViewport({ ratio: 1 });

  await page.keyboard.press("Enter");
  await expect(page.getByRole("main")).toBeFocused();
});

test.describe("below the desktop breakpoint", () => {
  test.skip(({ viewport }) => viewport!.width >= 1280, "inline navigation");

  const menu = (page: Page) => ({
    trigger: page.getByRole("button", { name: "Abrir menu" }),
    panel: page.getByRole("dialog", { name: "Menu" }),
    close: page.getByRole("button", { name: "Fechar menu" }),
  });

  /** Reaches the menu button from the top of the page using only Tab. */
  async function openWithKeyboard(page: Page, key = "Enter") {
    const { trigger, panel } = menu(page);

    // Skip link, logo, menu button.
    for (let step = 0; step < 3; step += 1) {
      await page.keyboard.press("Tab");
    }
    await expect(trigger).toBeFocused();

    await page.keyboard.press(key);
    await expect(panel).toBeVisible();
  }

  for (const key of ["Enter", "Space"]) {
    test(`opens with ${key} and focuses the panel`, async ({ page }) => {
      await openWithKeyboard(page, key);

      await expect(menu(page).close).toBeFocused();
    });
  }

  test("keeps focus inside the panel in both directions", async ({ page }) => {
    await openWithKeyboard(page);
    const { panel, close } = menu(page);
    const inOrder = [
      close,
      panel.getByRole("link", { name: "Vídeos e Telas" }),
      panel.getByRole("link", { name: "Bastidores (site externo)" }),
      panel.getByRole("link", { name: "Comunidade (site externo)" }),
      panel.getByRole("link", { name: BUY }),
    ];

    for (const next of [...inOrder.slice(1), close]) {
      await page.keyboard.press("Tab");
      await expect(next).toBeFocused();
    }

    for (const previous of inOrder.toReversed()) {
      await page.keyboard.press("Shift+Tab");
      await expect(previous).toBeFocused();
    }
  });

  test("closes with Escape and returns focus to the button", async ({
    page,
  }) => {
    await openWithKeyboard(page);

    await page.keyboard.press("Escape");

    const { panel, trigger } = menu(page);
    await expect(panel).toBeHidden();
    await expect(trigger).toBeFocused();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  });

  test("closes with the close button and returns focus", async ({ page }) => {
    await openWithKeyboard(page);

    await page.keyboard.press("Enter");

    await expect(menu(page).panel).toBeHidden();
    await expect(menu(page).trigger).toBeFocused();
  });

  test("closes when an in-page link is chosen", async ({ page }) => {
    await openWithKeyboard(page);

    await page.keyboard.press("Tab");
    await page.keyboard.press("Enter");

    await expect(menu(page).panel).toBeHidden();
    await expect(page).toHaveURL(/#reino-nordico$/);
  });

  test("locks page scrolling only while open", async ({ page }) => {
    const overflow = () =>
      page.evaluate(() => getComputedStyle(document.documentElement).overflow);

    await openWithKeyboard(page);
    expect(await overflow()).toBe("hidden");

    await page.keyboard.press("Escape");
    await expect.poll(overflow).toBe("visible");
  });

  test("closes when the window grows to the desktop layout", async ({
    page,
  }) => {
    await openWithKeyboard(page);

    await page.setViewportSize({ width: 1280, height: 800 });

    await expect(menu(page).panel).toBeHidden();
  });

  test("has no WCAG violations with the menu open", async ({ page }) => {
    await openWithKeyboard(page);

    const { violations } = await new AxeBuilder({ page })
      .withTags(WCAG_TAGS)
      .analyze();

    expect(violations).toEqual([]);
  });
});

test.describe("desktop layout", () => {
  test.skip(({ viewport }) => viewport!.width < 1280, "menu panel");

  test("reaches every header link in order", async ({ page }) => {
    const header = page.getByRole("banner");
    const names = [
      "Pular para o conteúdo",
      "God of War Ragnarök, início",
      "Vídeos e Telas",
      "Bastidores (site externo)",
      "Comunidade (site externo)",
      BUY,
    ];

    for (const name of names) {
      await page.keyboard.press("Tab");
      await expect(header.getByRole("link", { name })).toBeFocused();
    }
    await expect(page.getByRole("button", { name: "Abrir menu" })).toBeHidden();
  });

  test("shows a visible focus outline", async ({ page }) => {
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");

    const link = page.getByRole("link", { name: "Vídeos e Telas" });
    await expect(link).toHaveCSS("outline-style", "solid");
    await expect(link).toHaveCSS("outline-width", "2px");
    await expect(link).toHaveCSS("outline-offset", "2px");
  });

  test("follows the layout widths of the design", async ({ page }) => {
    const left = async (name: string | RegExp) =>
      (await page.getByRole("link", { name }).boundingBox())!.x;

    expect(await left("God of War Ragnarök, início")).toBe(100);
    const heading = await page.getByRole("heading", { level: 1 }).boundingBox();
    expect(heading).toMatchObject({ x: 200, width: 1520 });

    await page.setViewportSize({ width: 2560, height: 1080 });

    expect(await left("God of War Ragnarök, início")).toBe(320 + 100);
  });

  test("keeps the header on one row at the breakpoint", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    const header = page.getByRole("banner");

    for (const name of ["Vídeos e Telas", BUY]) {
      const box = await header.getByRole("link", { name }).boundingBox();
      expect(box!.height).toBeLessThanOrEqual(56);
      expect(box!.x + box!.width).toBeLessThanOrEqual(1280);
    }
  });
});

test("disables transitions when reduced motion is requested", async ({
  page,
}) => {
  const link = page
    .getByRole("link", { name: BUY, includeHidden: true })
    .first();
  await expect(link).toHaveCSS("transition-duration", "0.15s");

  await page.emulateMedia({ reducedMotion: "reduce" });

  await expect(link).toHaveCSS("transition-duration", "0s");
});
