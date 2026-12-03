import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";

const WCAG_TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

const TITLE = "Trailer de revelação de God of War Ragnarök";

const trailer = (page: Page) => ({
  trigger: page.getByRole("button", { name: "Assistir ao trailer" }),
  dialog: page.getByRole("dialog", { name: TITLE }),
  close: page.getByRole("button", { name: "Fechar vídeo" }),
  frame: page.locator("dialog iframe"),
  playerButton: page
    .frameLocator("dialog iframe")
    .getByRole("button", { name: "Pausar" }),
});

/** Stands in for the player, so the suite never depends on YouTube. */
async function stubPlayer(page: Page) {
  await page.route(/youtube/, (route) =>
    route.fulfill({
      contentType: "text/html",
      body: '<!doctype html><html lang="pt-BR"><title>Player</title><button>Pausar</button>',
    }),
  );
}

/** Reaches the trailer button using only the keyboard. */
async function openWithKeyboard(page: Page) {
  await page.keyboard.press("Tab"); // skip link
  await page.keyboard.press("Enter");
  for (let step = 0; step < 3; step += 1) {
    await page.keyboard.press("Tab"); // buy, learn more, trailer
  }
  await expect(trailer(page).trigger).toBeFocused();

  await page.keyboard.press("Enter");
  await expect(trailer(page).dialog).toBeVisible();
  await expect(trailer(page).playerButton).toBeVisible();
}

test("requests nothing from other origins before the click", async ({
  page,
  baseURL,
}) => {
  const external: string[] = [];
  page.on("request", (request) => {
    const url = request.url();
    if (!url.startsWith(baseURL!) && !url.startsWith("data:")) {
      external.push(url);
    }
  });
  await stubPlayer(page);

  await page.goto("/", { waitUntil: "networkidle" });
  // Neither pointing at nor focusing the thumbnail may preload the player.
  await trailer(page).trigger.hover();
  await trailer(page).trigger.focus();
  // Not the mouse wheel, which mobile WebKit does not have.
  await page.evaluate(() =>
    window.scrollTo({ top: 4000, behavior: "instant" }),
  );
  await page.waitForLoadState("networkidle");

  expect(external).toEqual([]);

  await trailer(page).trigger.click();
  await expect(trailer(page).playerButton).toBeVisible();

  expect(external).toEqual([
    expect.stringContaining(
      "https://www.youtube-nocookie.com/embed/x6oF3Jxu7X0",
    ),
  ]);
});

test.describe("trailer dialog", () => {
  test.beforeEach(async ({ page }) => {
    await stubPlayer(page);
    await page.goto("/");
  });

  for (const key of ["Tab", "Shift+Tab"]) {
    test(`keeps focus inside with ${key}, through the player`, async ({
      page,
    }) => {
      await openWithKeyboard(page);
      const { close, playerButton } = trailer(page);
      await expect(close).toBeFocused();
      const visited = { close: 0, player: 0 };

      for (let step = 0; step < 8; step += 1) {
        await page.keyboard.press(key);
        await expect
          .poll(() =>
            page.evaluate(() =>
              Boolean(document.activeElement?.closest("dialog[open]")),
            ),
          )
          .toBe(true);
        if (await isFocused(close)) visited.close += 1;
        if (await isFocused(playerButton)) visited.player += 1;
      }

      expect(visited.close).toBeGreaterThan(1);
      expect(visited.player).toBeGreaterThan(1);
    });
  }

  test("closes with Escape, stops the video and returns focus", async ({
    page,
  }) => {
    await openWithKeyboard(page);

    await page.keyboard.press("Escape");

    const { dialog, frame, trigger } = trailer(page);
    await expect(dialog).toBeHidden();
    await expect(frame).toHaveCount(0);
    await expect(trigger).toBeFocused();
  });

  test("closes with the close button and returns focus", async ({ page }) => {
    await openWithKeyboard(page);

    await page.keyboard.press("Enter");

    const { frame, trigger } = trailer(page);
    await expect(frame).toHaveCount(0);
    await expect(trigger).toBeFocused();
  });

  test("fits the player inside the viewport", async ({ page }) => {
    await page.setViewportSize({ width: 844, height: 390 });
    await trailer(page).trigger.click();

    await expect(trailer(page).frame).toBeInViewport({ ratio: 1 });
    await expect(trailer(page).close).toBeInViewport({ ratio: 1 });
  });

  test("has no WCAG violations while open", async ({ page }) => {
    await openWithKeyboard(page);

    const { violations } = await new AxeBuilder({ page })
      .withTags(WCAG_TAGS)
      .analyze();

    expect(violations).toEqual([]);
  });
});

test("preloads the largest image and downloads one artwork", async ({
  page,
  viewport,
  browserName,
}) => {
  const artwork = new Set<string>();
  page.on("request", (request) => {
    const file = new URL(request.url()).searchParams.get("url");
    if (file?.includes("hero-art")) artwork.add(file);
  });

  await page.goto("/", { waitUntil: "networkidle" });

  expect([...artwork]).toEqual([
    viewport!.width < 768
      ? "/images/hero-art-mobile.png"
      : "/images/hero-art.png",
  ]);

  // WebKit may report the largest paint without a URL; the rest runs elsewhere.
  if (browserName === "webkit") return;

  const { largest, preloaded } = await page.evaluate(async () => {
    const entry = await new Promise<PerformanceEntry & { url: string }>(
      (resolve) => {
        new PerformanceObserver((list) =>
          resolve(
            list.getEntries().at(-1) as PerformanceEntry & { url: string },
          ),
        ).observe({ type: "largest-contentful-paint", buffered: true });
      },
    );
    const links = document.querySelectorAll<HTMLLinkElement>(
      'link[rel="preload"][as="image"]',
    );

    return {
      largest: new URL(entry.url).search,
      preloaded: [...links]
        .filter((link) => !link.media || matchMedia(link.media).matches)
        .flatMap((link) => link.imageSrcset.split(", "))
        .map((candidate) => new URL(candidate.split(" ")[0]!, location.href))
        .map((url) => url.search),
    };
  });

  expect(preloaded).toContain(largest);
});

test.describe("layout", () => {
  test.skip(({ viewport }) => viewport!.width < 1280, "sets its own widths");

  const boxes = async (page: Page) => {
    const box = async (selector: string) =>
      (await page.locator(selector).first().boundingBox())!;

    return {
      header: await box("header"),
      title: await box("h1"),
      buttons: await box("h1 ~ div"),
      art: await box("section picture img"),
      video: await box('section button[aria-haspopup="dialog"]'),
    };
  };

  test("matches the design coordinates at 1920px", async ({ page }) => {
    await page.goto("/");
    const { title, art, video } = await boxes(page);

    expectNear(title, { x: 200, y: 238, width: 878 });
    expectNear(art, { x: 765, y: 141, width: 1150, height: 744 });
    expectNear(video, { x: 1224, y: 546, width: 496, height: 279 });
  });

  test("breaks the title in two lines across desktop widths", async ({
    page,
  }) => {
    await page.goto("/");

    for (const width of [1280, 1440, 1600]) {
      await page.setViewportSize({ width, height: 900 });
      const lines = await page.locator("h1").evaluate((title) => {
        const range = document.createRange();
        range.selectNodeContents(title);
        return range.getClientRects().length;
      });

      expect(lines, `${width}px`).toBe(2);
    }
  });

  for (const width of [390, 768, 1280]) {
    test(`stacks title, buttons and video at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/");
      const { header, title, buttons, video } = await boxes(page);

      expect(title.y).toBeGreaterThanOrEqual(header.y + header.height);
      expect(buttons.y).toBeGreaterThanOrEqual(title.y + title.height);
      if (width < 1280) {
        expect(video.y).toBeGreaterThanOrEqual(buttons.y + buttons.height);
      } else {
        expect(video.x).toBeGreaterThan(buttons.x + buttons.width);
      }
    });
  }
});

function isFocused(locator: ReturnType<Page["locator"]>) {
  return locator.evaluate((element) => element.matches(":focus"));
}

function expectNear(
  actual: Record<string, number>,
  expected: Record<string, number>,
) {
  for (const [key, value] of Object.entries(expected)) {
    expect(Math.abs(actual[key]! - value), key).toBeLessThanOrEqual(2);
  }
}

test("cannot be scrolled sideways by its bleeding artwork", async ({
  page,
}) => {
  await page.setViewportSize({ width: 768, height: 900 });
  await page.goto("/", { waitUntil: "networkidle" });

  const scrolled = await page.locator("#hero-title").evaluate((title) => {
    const section = title.closest("section")!;
    section.scrollLeft = 100;
    return section.scrollLeft;
  });

  expect(scrolled).toBe(0);
});
