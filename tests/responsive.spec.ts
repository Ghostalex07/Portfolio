import { expect, openApp, test } from "./support/harness";

const WIDTHS = [320, 390, 768, 1024, 1440, 1920] as const;

test.describe("Responsive 320–1920", () => {
  for (const width of WIDTHS) {
    test(`sin overflow horizontal a ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await openApp(page);

      const metrics = await page.evaluate(() => ({
        viewport: window.innerWidth,
        html: document.documentElement.scrollWidth,
        body: document.body.scrollWidth,
        sections: [...document.querySelectorAll("main > section")].map((section) => ({
          id: section.id,
          width: section.getBoundingClientRect().width,
        })),
      }));

      expect(metrics.html).toBeLessThanOrEqual(metrics.viewport);
      expect(metrics.body).toBeLessThanOrEqual(metrics.viewport);
      expect(metrics.sections).toHaveLength(7);
      expect(metrics.sections.map((section) => section.id).filter(Boolean)).toEqual([
        "about",
        "experience",
        "skills",
        "projects",
        "certs",
        "contact",
      ]);
      for (const section of metrics.sections) {
        expect(section.width).toBeLessThanOrEqual(metrics.viewport);
      }
    });
  }

  test("ES y EN caben a 390 y 1440", async ({ page }) => {
    for (const width of [390, 1440] as const) {
      await page.setViewportSize({ width, height: 900 });
      for (const lang of ["es", "en"] as const) {
        await openApp(page, { lang });
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - window.innerWidth,
        );
        expect(overflow, `${lang} a ${width}px`).toBeLessThanOrEqual(0);
      }
    }
  });
});
