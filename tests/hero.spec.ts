import { expect, openApp, test } from "./support/harness";

test.describe("Hero", () => {
  test("tiene nombre, rol, intro y exactamente dos CTAs", async ({ page }) => {
    await openApp(page, { lang: "es" });

    await expect(page.locator(".hero-line")).toHaveCount(2);
    await expect(page.locator("#hero-title")).toHaveText("Alejandro Blanco");
    await expect(page.locator("#hero-title")).toBeVisible();
    await expect(page.locator("section[aria-labelledby='hero-title'] p").first()).toHaveText(
      "Full-stack developer · QA automation & security",
    );
    await expect(page.locator(".hero-intro")).toHaveText(
      "Desarrollo software full-stack y automatizo los tests que lo mantienen estable. Ahora en DIGITAL55.",
    );

    const ctas = page.locator("section[aria-labelledby='hero-title'] a.btn");
    await expect(ctas).toHaveCount(2);
    await expect(ctas.nth(0)).toHaveAttribute("href", "#projects");
    await expect(ctas.nth(0)).toHaveText("Ver proyectos");
    await expect(ctas.nth(1)).toHaveAttribute("href", "./cv/alejandro-blanco-cv-es.pdf");
    await expect(ctas.nth(1)).toHaveText("Descargar CV");
  });

  test("no conserva el panel ni los textos del diseno anterior", async ({ page }) => {
    await openApp(page, { lang: "es" });

    const hero = page.locator("section[aria-labelledby='hero-title']");
    await expect(hero.getByText("Available for work")).toHaveCount(0);
    await expect(hero.getByText("telemetry", { exact: false })).toHaveCount(0);
    await expect(hero.getByText("Software Developer at DIGITAL55", { exact: false })).toHaveCount(0);
    await expect(hero.locator("aside")).toHaveCount(0);
  });

  test("el nombre cabe en una linea a 1440", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await openApp(page, { lang: "es" });

    const tops = await page.locator(".hero-line").evaluateAll((elements) =>
      elements.map((element) => element.getBoundingClientRect().top),
    );

    expect(Math.max(...tops) - Math.min(...tops)).toBeLessThan(2);
  });

  test("a 390 no hay overflow y el hero sigue siendo legible", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await openApp(page, { lang: "es" });

    const layout = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      heroHeight: document.querySelector("section[aria-labelledby='hero-title']")?.clientHeight ?? 0,
    }));

    expect(layout.scrollWidth).toBeLessThanOrEqual(layout.innerWidth);
    expect(layout.heroHeight).toBeGreaterThan(420);
    await expect(page.locator(".hero-intro")).toBeVisible();
  });
});
