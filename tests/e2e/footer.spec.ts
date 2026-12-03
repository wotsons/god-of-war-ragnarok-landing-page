import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const WCAG_TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("is the page's contentinfo landmark, outside main", async ({ page }) => {
  await expect(page.getByRole("contentinfo")).toContainText("Projeto de fã");
  await expect(page.locator("main footer")).toHaveCount(0);
});

test("keeps each external mark on the line of its link", async ({ page }) => {
  await page.setViewportSize({ width: 1920, height: 900 });

  // The links inside the credit sentence.
  const links = page
    .getByRole("contentinfo")
    .getByRole("paragraph")
    .filter({ hasText: "Design adaptado" })
    .getByRole("link");
  await expect(links).toHaveCount(3);

  for (const link of await links.all()) {
    const { height, line } = await link.evaluate((element) => ({
      height: element.getBoundingClientRect().height,
      line: parseFloat(getComputedStyle(element).lineHeight),
    }));
    expect(height).toBeLessThan(line * 1.5);
  }
});

test("is walked link by link with Tab", async ({ page }) => {
  const links = page.getByRole("contentinfo").getByRole("link");
  await expect(links).toHaveCount(11);
  await links.first().focus();

  for (let index = 1; index < 11; index += 1) {
    await page.keyboard.press("Tab");
    await expect(links.nth(index)).toBeFocused();
    await expect(links.nth(index)).toHaveCSS("outline-style", "solid");
  }
});

test("jumps to a section and back to the top", async ({ page }) => {
  const footer = page.getByRole("contentinfo");

  await footer.getByRole("link", { name: "Armas", exact: true }).click();
  await expect(page.locator("#armas h2")).toBeInViewport();

  await footer.getByRole("link", { name: "Voltar ao topo" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toBeInViewport();
});

test("leaves the whole page without accessibility violations", async ({
  page,
}) => {
  // Below 1280px the heroes list only becomes focusable once hydrated.
  if (page.viewportSize()!.width < 1280) {
    await expect(
      page.getByRole("group", { name: "Lista de heróis" }),
    ).toHaveAttribute("tabindex", "0");
  }

  const results = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze();

  expect(results.violations).toEqual([]);
});

test("does not scroll sideways at 320px", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.getByRole("contentinfo").scrollIntoViewIfNeeded();

  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    320,
  );
});
