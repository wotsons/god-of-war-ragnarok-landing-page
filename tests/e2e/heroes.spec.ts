import { expect, type Page, test } from "@playwright/test";

const NAMES = ["Kratos", "Atreus", "Freya", "Angrboda"];

const carousel = (page: Page) => ({
  scroller: page.getByRole("group", { name: "Lista de heróis" }),
  previous: page.getByRole("button", { name: "Herói anterior" }),
  next: page.getByRole("button", { name: "Próximo herói" }),
  card: (name: string) =>
    page.locator("#herois").getByRole("listitem").filter({ hasText: name }),
});

const scrollLeft = (page: Page) =>
  carousel(page).scroller.evaluate((element) => element.scrollLeft);

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("is where 'Saiba mais' leads", async ({ page }) => {
  await page.getByRole("link", { name: "Saiba mais", exact: true }).click();

  await expect(page).toHaveURL(/#herois$/);
  await expect(
    page.getByRole("heading", { name: "Os maiores heróis dos Nove Reinos" }),
  ).toBeInViewport();
});

test.describe("with cards off screen", () => {
  test.skip(({ viewport }) => viewport!.width >= 1280, "every card fits");

  test("shows one card and part of the next", async ({ page }) => {
    const { card } = carousel(page);
    await card("Kratos").scrollIntoViewIfNeeded();

    await expect(card("Kratos")).toBeInViewport({ ratio: 0.99 });
    await expect(card("Atreus")).toBeInViewport();
    await expect(card("Atreus")).not.toBeInViewport({ ratio: 0.5 });
  });

  test("reaches both ends with the arrow keys", async ({ page }) => {
    const { scroller, next, previous, card } = carousel(page);
    await scroller.focus();
    await expect(scroller).toHaveCSS("outline-style", "solid");

    await expect(async () => {
      await page.keyboard.press("ArrowRight");
      await expect(next).toHaveAttribute("aria-disabled", "true", {
        timeout: 500,
      });
    }).toPass();
    await expect(card("Angrboda")).toBeInViewport({ ratio: 0.99 });

    await expect(async () => {
      await page.keyboard.press("ArrowLeft");
      await expect(previous).toHaveAttribute("aria-disabled", "true", {
        timeout: 500,
      });
    }).toPass();
  });

  test("is reached by Tab, followed by the arrow buttons", async ({ page }) => {
    const { scroller, previous, next } = carousel(page);
    // The list only joins the tab order once hydrated.
    await expect(scroller).toHaveAttribute("tabindex", "0");
    await page.getByRole("link", { name: "Saiba mais", exact: true }).focus();
    await page.keyboard.press("Tab"); // trailer
    for (const target of [scroller, previous, next]) {
      await page.keyboard.press("Tab");
      await expect(target).toBeFocused();
    }
  });

  test("walks to the last card with the next button", async ({ page }) => {
    const { next, previous, card } = carousel(page);
    await expect(previous).toHaveAttribute("aria-disabled", "true");
    await next.focus();

    await expect(async () => {
      const before = await scrollLeft(page);
      await page.keyboard.press("Enter");
      await expect
        .poll(() => scrollLeft(page), { timeout: 1000 })
        .toBeGreaterThan(before);
      await expect(next).toHaveAttribute("aria-disabled", "true", {
        timeout: 1000,
      });
    }).toPass();

    // Only the sideways position matters: focusing the button below the list
    // may leave the top of the card above the window.
    await card("Angrboda").scrollIntoViewIfNeeded();
    await expect(card("Angrboda")).toBeInViewport({ ratio: 0.99 });
    // The focus must survive the button becoming unavailable.
    await expect(next).toBeFocused();

    await previous.click();
    await expect(next).toHaveAttribute("aria-disabled", "false");
  });

  test("offers arrows of at least 44px", async ({ page }) => {
    for (const button of [carousel(page).previous, carousel(page).next]) {
      const box = (await button.boundingBox())!;
      expect(Math.min(box.width, box.height)).toBeGreaterThanOrEqual(44);
    }
  });

  test("jumps without animation under reduced motion", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await carousel(page).next.scrollIntoViewIfNeeded();

    // Read in the same task as the click: a smooth scroll would not have moved.
    const moved = await carousel(page).next.evaluate((button) => {
      (button as HTMLButtonElement).click();
      return document.getElementById(button.getAttribute("aria-controls")!)!
        .scrollLeft;
    });

    expect(moved).toBeGreaterThan(0);
  });

  test("never scrolls by itself", async ({ page }) => {
    await carousel(page).scroller.scrollIntoViewIfNeeded();
    await page.waitForTimeout(3000);

    expect(await scrollLeft(page)).toBe(0);
  });
});

test.describe("on a touch screen", () => {
  test.use({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
  });
  test.skip(({ viewport }) => viewport!.width >= 1280, "runs once");

  test("scrolls by swiping and shows the cards lit", async ({ page }) => {
    const { scroller, card } = carousel(page);
    await scroller.scrollIntoViewIfNeeded();
    const box = (await scroller.boundingBox())!;
    // Raw touch events: Chromium's synthetic scroll gesture does nothing
    // in headless mode.
    const session = await page.context().newCDPSession(page);
    const y = box.y + box.height / 2;
    const touch = (type: "touchStart" | "touchMove" | "touchEnd", x?: number) =>
      session.send("Input.dispatchTouchEvent", {
        type,
        touchPoints: x === undefined ? [] : [{ x, y }],
      });

    const start = box.x + box.width * 0.8;
    await touch("touchStart", start);
    for (let step = 1; step <= 10; step += 1) {
      await touch("touchMove", start - 25 * step);
    }
    await touch("touchEnd");

    await expect.poll(() => scrollLeft(page)).toBeGreaterThan(0);
    await expect(card("Atreus").locator("div[class*='bg-bg/50']")).toHaveCSS(
      "opacity",
      "0",
    );
  });
});

test.describe("desktop layout", () => {
  test.skip(({ viewport }) => viewport!.width < 1280, "carousel");

  test("matches the design measures at 1920px", async ({ page }) => {
    const heading = (await page.locator("#herois h2").boundingBox())!;
    expect(Math.round(heading.y)).toBe(1061);

    for (const [index, name] of NAMES.entries()) {
      const box = (await carousel(page).card(name).boundingBox())!;
      expect([box.x, box.y, box.width, box.height].map(Math.round)).toEqual([
        200 + index * (368 + 16),
        1150,
        368,
        560,
      ]);
    }
  });

  test("hides the arrows and keeps the list out of the tab order", async ({
    page,
  }) => {
    for (const width of [1280, 1920]) {
      await page.setViewportSize({ width, height: 900 });
      await expect(carousel(page).next).toBeHidden();
      await expect(carousel(page).scroller).not.toHaveAttribute("tabindex");
    }
  });

  test("brings the arrows back when the window shrinks", async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 900 });

    await expect(carousel(page).next).toBeVisible();
    await expect(carousel(page).scroller).toHaveAttribute("tabindex", "0");
  });

  test("lights up the hovered card with an accent border", async ({ page }) => {
    const card = carousel(page).card("Freya");
    const veil = card.locator("div[class*='bg-bg/50']");
    const backdrop = card.locator("div[class*='bg-surface']");
    await expect(veil).toHaveCSS("opacity", "1");

    await card.hover();

    await expect(veil).toHaveCSS("opacity", "0");
    await expect(backdrop).toHaveCSS("border-top-color", "rgb(80, 146, 210)");
  });
});
