import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";

const WCAG_TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

const DESCRIPTIONS = [
  "Kratos e Atreus diante da Serpente do Mundo",
  "Kratos enfrenta inimigos em uma encosta nevada",
  "Atreus e Kratos conversam nas montanhas nevadas",
];

const gallery = (page: Page) => ({
  thumbnail: (index = 0) =>
    page.getByRole("button", { name: `Ampliar: ${DESCRIPTIONS[index]}` }),
  dialog: page.getByRole("dialog"),
  picture: page.locator("dialog img"),
  close: page.getByRole("button", { name: "Fechar imagem" }),
});

test.beforeEach(async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
});

test("opens each picture by keyboard and returns the focus", async ({
  page,
}) => {
  const { thumbnail, dialog, picture, close } = gallery(page);

  for (const [index, description] of DESCRIPTIONS.entries()) {
    await thumbnail(index).focus();
    await page.keyboard.press("Enter");

    await expect(dialog).toHaveAccessibleName(description);
    await expect(picture).toHaveAttribute("alt", description);
    await expect(close).toBeFocused();

    // The close button is the only control, so Tab stays on it.
    for (const key of ["Tab", "Shift+Tab"]) {
      await page.keyboard.press(key);
      await expect(close).toBeFocused();
    }

    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(thumbnail(index)).toBeFocused();
  }
});

test("closes with the button and returns the focus", async ({ page }) => {
  const { thumbnail, dialog, close } = gallery(page);

  await thumbnail(1).click();
  await close.click();

  await expect(dialog).toBeHidden();
  await expect(thumbnail(1)).toBeFocused();
});

test("stays open when reopened before the last close is reported", async ({
  page,
}) => {
  const { thumbnail, dialog } = gallery(page);
  await thumbnail(0).click();

  // Same task, so the `close` event of the first picture is still pending.
  await thumbnail(1).evaluate((button: HTMLButtonElement) => {
    document.querySelector<HTMLDialogElement>("dialog[open]")!.close();
    button.click();
  });
  await page.waitForTimeout(300);

  await expect(dialog).toHaveAccessibleName(DESCRIPTIONS[1]!);
});

test("loads the large picture only when asked, without a jump", async ({
  page,
}) => {
  const { thumbnail, picture } = gallery(page);
  // WebKit loads lazy thumbnails late; they must not be taken for the large file.
  for (const image of await page.locator("#reino-nordico li img").all()) {
    await image.scrollIntoViewIfNeeded();
    await expect(image).toHaveJSProperty("complete", true);
  }
  await thumbnail().scrollIntoViewIfNeeded();
  await page.waitForLoadState("networkidle");
  const before = await page.evaluate(() => window.scrollY);

  // Hold the large file back to measure the space reserved for it.
  let release = () => {};
  const held = new Promise<void>((resolve) => (release = resolve));
  const requested: string[] = [];
  await page.route(/_next\/image.*realm-shot/, async (route) => {
    requested.push(route.request().url());
    await held;
    await route.continue();
  });
  await thumbnail().hover();
  await thumbnail().focus();
  expect(requested).toEqual([]);
  await thumbnail().click();

  const empty = (await picture.boundingBox())!;
  expect(empty.height).toBeCloseTo((empty.width * 828) / 1472, 0);

  // A thumbnail may already hold a file big enough, so only the size is sure.
  release();
  await expect
    .poll(() =>
      picture.evaluate((image: HTMLImageElement) => image.naturalWidth),
    )
    .toBeGreaterThan(0);
  expect(await picture.boundingBox()).toEqual(empty);
  expect(await page.evaluate(() => window.scrollY)).toBe(before);
});

test("has no accessibility violations with the picture open", async ({
  page,
}) => {
  await gallery(page).thumbnail().click();

  const results = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze();

  expect(results.violations).toEqual([]);
});

test("does not scroll sideways at 320px", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await gallery(page).thumbnail().scrollIntoViewIfNeeded();

  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    320,
  );
});

test.describe("on a touch screen", () => {
  test.use({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
  });
  test.skip(({ viewport }) => viewport!.width >= 1280, "runs once");

  test("shows the thumbnails lit and opens them with a tap", async ({
    page,
  }) => {
    const { thumbnail, dialog, close } = gallery(page);
    await expect(thumbnail().locator("img")).toHaveCSS("opacity", "1");

    await thumbnail().tap();
    await expect(dialog).toBeVisible();
    await close.tap();
    await expect(dialog).toBeHidden();
  });
});

test.describe("desktop layout", () => {
  test.skip(({ viewport }) => viewport!.width < 1280, "stacked below 1280px");

  test("matches the design measures at 1920px", async ({ page }) => {
    for (const index of [0, 1, 2]) {
      const box = (await gallery(page).thumbnail(index).boundingBox())!;
      expect(box.x).toBeCloseTo(200, 0);
      expect(box.width).toBeCloseTo(368, 0);
      expect(box.height).toBeCloseTo(207, 0);
    }

    const heading = (await page.locator("#reino-nordico h2").boundingBox())!;
    expect(heading.x).toBeCloseTo(1290, 0);
  });

  test("lights up the thumbnail under the pointer or the focus", async ({
    page,
  }) => {
    const { thumbnail } = gallery(page);
    await expect(thumbnail(1).locator("img")).toHaveCSS("opacity", "0.5");
    // Opaque behind the picture, or the boat art would show through it.
    await expect(thumbnail(1)).toHaveCSS("background-color", "rgb(22, 22, 26)");

    await thumbnail(1).hover();
    await expect(thumbnail(1).locator("img")).toHaveCSS("opacity", "1");

    await thumbnail(0).focus();
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    await expect(thumbnail(2).locator("img")).toHaveCSS("opacity", "1");
    await expect(thumbnail(2).locator("span").first()).toHaveCSS(
      "border-top-color",
      "rgb(80, 146, 210)",
    );
  });

  test("is where 'Vídeos e Telas' leads", async ({ page }) => {
    await page.getByRole("link", { name: "Vídeos e Telas" }).click();

    await expect(page).toHaveURL(/#reino-nordico$/);
    await expect(
      page.getByRole("heading", { name: "Lute no Reino Nórdico" }),
    ).toBeInViewport();
  });
});
