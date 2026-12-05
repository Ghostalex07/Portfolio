import { expect, openApp, test } from "./support/harness";

test.describe("Sobre mí y experiencia", () => {
  test("About tiene dos párrafos y una línea de fuera del trabajo", async ({ page }) => {
    await openApp(page);

    const about = page.locator("#about");
    await expect(about.locator("[data-about-paragraph]")).toHaveCount(2);
    await expect(about.locator("[data-about-outside]")).toContainText("Linux");
    await expect(about.locator("[data-about-outside]")).toContainText("Immich");
    await expect(about.locator("[data-about-outside]")).toContainText("gym");
    await expect(about).not.toContainText(/principles/i);
  });

  test("Experience tiene tres roles con fechas, empresa y bullets", async ({ page }) => {
    await openApp(page);

    const items = page.locator("#experience .exp-item");
    await expect(items).toHaveCount(3);

    for (let index = 0; index < 3; index += 1) {
      const item = items.nth(index);
      await expect(item.locator("[data-date]")).toBeVisible();
      await expect(item.locator("h3")).toHaveCount(1);
      const bullets = await item.locator("li").count();
      expect(bullets, `rol ${index + 1} con ${bullets} bullets`).toBeGreaterThanOrEqual(2);
      expect(bullets, `rol ${index + 1} con ${bullets} bullets`).toBeLessThanOrEqual(3);
    }

    await expect(items.filter({ hasText: "DIGITAL55" })).toHaveCount(1);
    await expect(items.filter({ hasText: "IT Instructor" })).toHaveCount(1);
    await expect(items.filter({ hasText: "RTTC" })).toHaveCount(1);
    await expect(items.nth(0).locator('[data-current="true"]')).toHaveCount(1);
    await expect(items.nth(0)).toContainText("Jul 2026");
  });

  test("no hay métricas inventadas", async ({ page }) => {
    await openApp(page);

    const text = await page.locator("#about, #experience").allInnerTexts();
    expect(text.join("\n")).not.toMatch(/%|\+\s*\d|\busers?\b|\bclients?\b|\brevenue\b/i);
  });

  test("el copy cambia a inglés", async ({ page }) => {
    await openApp(page, { lang: "en" });

    await expect(page.locator("#about")).toContainText("Outside work");
    await expect(page.locator("#experience .exp-item").first()).toContainText("Present");
    await expect(page.locator("#experience")).not.toContainText("Presente");
  });
});
