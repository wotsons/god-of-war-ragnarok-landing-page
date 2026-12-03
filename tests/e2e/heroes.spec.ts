import { expect, type Page, test } from "@playwright/test";

const NAMES = ["Kratos", "Atreus", "Freya", "Angrboda"];

const carousel = (page: Page) => ({
  scroller: page.getByRole("group", { name: "Lista de heróis" }),
  previous: page.getByRole("button", { name: "Herói anterior" }),
  next: page.getByRole("button", { name: "Próximo herói" }),
  pause: page.getByRole("button", { name: "Pausar slide" }),
  play: page.getByRole("button", { name: "Reproduzir slide" }),
});

/** Name of the resting card: centred on phones, first on the left otherwise. */
const leading = (page: Page) =>
  carousel(page).scroller.evaluate((element) => {
    const list = element.getBoundingClientRect();
    const centred = window.innerWidth < 768;
    const card = [...element.querySelectorAll("li")].find((item) => {
      const box = item.getBoundingClientRect();
      const inset = centred ? (list.width - box.width) / 2 : 0;
      return Math.abs(box.left - list.left - inset) < 2;
    });
    return card?.textContent ?? "";
  });

test.beforeEach(async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  // Wait for the repeats, which arrive with hydration.
  await expect(page.locator("#herois li")).toHaveCount(12);
  await carousel(page).scroller.scrollIntoViewIfNeeded();
});

test("is where 'Saiba mais' leads", async ({ page }) => {
  await page.getByRole("link", { name: "Saiba mais", exact: true }).click();

  await expect(page).toHaveURL(/#herois$/);
  await expect(
    page.getByRole("heading", { name: "Os maiores heróis dos Nove Reinos" }),
  ).toBeInViewport();
});

test("goes round endlessly with the next button", async ({ page }) => {
  await expect.poll(() => leading(page)).toBe("Kratos");

  for (let step = 1; step <= 9; step += 1) {
    await carousel(page).next.click();
    await expect.poll(() => leading(page)).toBe(NAMES[step % 4]);
    // Time for the unseen jump back to the middle copy.
    await page.waitForTimeout(200);
  }
});

test("goes round backwards too", async ({ page }) => {
  for (const name of ["Angrboda", "Freya", "Atreus", "Kratos", "Angrboda"]) {
    await carousel(page).previous.click();
    await expect.poll(() => leading(page)).toBe(name);
    await page.waitForTimeout(200);
  }
});

test("scrolls with the arrow keys", async ({ page }) => {
  await carousel(page).scroller.focus();
  await expect(carousel(page).scroller).toHaveCSS("outline-style", "solid");

  await page.keyboard.press("ArrowRight");

  await expect.poll(() => leading(page)).toBe("Atreus");
});

test("stays still under reduced motion until asked to play", async ({
  page,
}) => {
  await page.waitForTimeout(4500);
  expect(await leading(page)).toBe("Kratos");

  await carousel(page).play.click();
  await page.mouse.move(0, 0);

  await expect.poll(() => leading(page), { timeout: 6000 }).toBe("Atreus");
});

test("offers controls of at least 44px", async ({ page }) => {
  const { previous, play, next } = carousel(page);

  for (const button of [previous, play, next]) {
    const box = (await button.boundingBox())!;
    expect(Math.min(box.width, box.height)).toBeGreaterThanOrEqual(44);
  }
});

test.describe("with motion allowed", () => {
  test.use({ contextOptions: { reducedMotion: "no-preference" } });

  test("slides by itself until paused", async ({ page }) => {
    await page.mouse.move(0, 0);
    await expect.poll(() => leading(page), { timeout: 7000 }).toBe("Atreus");

    await carousel(page).pause.click();
    await page.mouse.move(0, 0);
    await page.waitForTimeout(5000);

    expect(await leading(page)).toBe("Atreus");
  });
});

test.describe("on a touch screen", () => {
  test.use({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
  });
  test.skip(({ viewport }) => viewport!.width >= 1280, "runs once");

  test("scrolls by swiping and shows the cards lit", async ({
    page,
    browserName,
  }) => {
    test.skip(browserName !== "chromium", "raw touch events need CDP");

    const { scroller } = carousel(page);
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

    await expect.poll(() => leading(page)).not.toBe("Kratos");
    await expect(
      page.locator("#herois li div[class*='bg-bg/50']").first(),
    ).toHaveCSS("opacity", "0");
  });
});

test.describe("phone layout", () => {
  test.skip(({ viewport }) => viewport!.width >= 768, "wide");

  test("centres the hero, with its neighbours peeking", async ({ page }) => {
    await expect.poll(() => leading(page)).toBe("Kratos");
    const card = (await page
      .locator("#herois li:not([aria-hidden])")
      .first()
      .boundingBox())!;

    expect(card.x + card.width / 2).toBeCloseTo(390 / 2, 0);
    expect(card.x).toBeGreaterThan(32);
  });
});

test.describe("desktop layout", () => {
  test.skip(({ viewport }) => viewport!.width < 1280, "narrow");

  test("shows three cards of the design size, centred", async ({ page }) => {
    const box = (await carousel(page).scroller.boundingBox())!;
    expect(Math.round(box.width)).toBe(3 * 368 + 2 * 16);
    expect(box.x + box.width / 2).toBeCloseTo(960, 0);

    const card = (await page
      .locator("#herois li:not([aria-hidden])")
      .first()
      .boundingBox())!;
    expect([card.width, card.height].map(Math.round)).toEqual([368, 560]);
  });

  test("lights up the hovered card with an accent border", async ({ page }) => {
    const card = page.locator("#herois li:not([aria-hidden])").nth(1);
    const veil = card.locator("div[class*='bg-bg/50']");
    const backdrop = card.locator("div[class*='bg-surface']");
    await expect(veil).toHaveCSS("opacity", "1");

    await card.hover();

    await expect(veil).toHaveCSS("opacity", "0");
    await expect(backdrop).toHaveCSS("border-top-color", "rgb(80, 146, 210)");
  });
});
