import { expect, openApp, test } from "./support/harness";
import { expectElementsExist, measureTranslateY, waitForFullyRevealed } from "./support/reveal";

/**
 * prefers-reduced-motion: reduce.
 *
 * Con la opcion activa la app no debe animar los reveals ni esconder contenido.
 */
test.describe("prefers-reduced-motion", () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test("los reveals se resuelven sin transicion", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await openApp(page);

    const reveal = page.locator("#about .about-reveal").first();
    await expect(reveal).toHaveAttribute("data-reveal", "in");

    const style = await reveal.evaluate((element) => {
      const computed = getComputedStyle(element);
      return { transform: computed.transform, duration: computed.transitionDuration };
    });

    expect(style.transform).toBe("none");
    expect(Number.parseFloat(style.duration)).toBeLessThan(0.01);
  });

  test("con reduced-motion nada queda en opacity 0", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await openApp(page);

    await page.evaluate(() => window.scrollTo(0, 0));
    await page.locator("#certs").scrollIntoViewIfNeeded();

    await expectElementsExist(page, ".cert-reveal");
    const stats = await waitForFullyRevealed(page, "", ".cert-reveal");
    const shifts = await measureTranslateY(page, ".cert-reveal");

    expect(stats.total, "no hay .cert-reveal en el DOM").toBeGreaterThan(0);
    expect(stats.hidden).toBe(0);
    expect(shifts.every((value) => Math.abs(value) < 1)).toBe(true);
  });
});
