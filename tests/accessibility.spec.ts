import { AxeBuilder } from "@axe-core/playwright";
import { expect, openApp, test } from "./support/harness";

const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];
const IMPACTS = new Set(["critical", "serious", "moderate", "minor"]);

async function expectNoSeriousViolations(page: Parameters<typeof openApp>[0]) {
  const results = await new AxeBuilder({ page }).withTags(TAGS).analyze();
  const serious = results.violations.filter((violation) => IMPACTS.has(violation.impact ?? ""));
  expect(serious, JSON.stringify(serious, null, 2)).toEqual([]);
}

test.describe("Accesibilidad", () => {
  test.use({ reducedMotion: "reduce" });

  for (const lang of ["es", "en"] as const) {
    for (const viewport of [
      { width: 1440, height: 900 },
      { width: 390, height: 844 },
    ]) {
      test(`axe sin violaciones graves en ${lang} a ${viewport.width}px`, async ({ page }) => {
        await page.setViewportSize(viewport);
        await openApp(page, { lang });
        await expect(page.locator("h1")).toBeVisible();
        await expectNoSeriousViolations(page);
      });
    }
  }

  test("axe sin violaciones graves con el menu movil abierto", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await openApp(page, { lang: "es" });
    await page.locator('button[aria-controls="mobile-menu"]').click();
    await expect(page.locator("#mobile-menu")).toBeVisible();
    await expectNoSeriousViolations(page);
  });

  test("el skip link es el primer foco y salta al contenido", async ({ page }) => {
    await openApp(page, { lang: "es" });
    await page.keyboard.press("Tab");

    const skip = page.locator('a[href="#main"]').first();
    await expect(skip).toBeFocused();
    await expect(skip).toBeVisible();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/#main$/);
  });
});
