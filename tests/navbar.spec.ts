import { expect, openApp, test } from "./support/harness";

test.describe("Navbar", () => {
  test("se compacta al hacer scroll y mantiene el fondo opaco", async ({ page }) => {
    await openApp(page);
    const header = page.locator("header[data-nav]");

    await expect(header).toBeVisible();
    const topHeight = await header.evaluate((el) => el.getBoundingClientRect().height);
    expect(topHeight).toBe(64);

    await page.evaluate(() => window.scrollTo(0, 420));
    await expect
      .poll(() => header.evaluate((el) => el.getBoundingClientRect().height))
      .toBe(52);

    const background = await header.evaluate((el) => getComputedStyle(el).backgroundColor);
    expect(background).not.toBe("rgba(0, 0, 0, 0)");
    expect(background).not.toBe("transparent");
  });

  test("el selector ES/EN marca el idioma activo y conserva los enlaces", async ({ page }) => {
    await openApp(page);
    const header = page.locator("header[data-nav]");

    await expect(header.getByRole("link", { name: "Inicio" })).toBeVisible();
    await expect(header.locator('[data-lang="es"]')).toHaveAttribute("aria-pressed", "true");
    await expect(header.locator('[data-lang="en"]')).toHaveAttribute("aria-pressed", "false");

    await header.locator('[data-lang="en"]').click();
    await expect(header.locator('[data-lang="en"]')).toHaveAttribute("aria-pressed", "true");
    await expect(header.locator('[data-lang="es"]')).toHaveAttribute("aria-pressed", "false");
    await expect(header.getByRole("link", { name: "Home" })).toBeVisible();
  });
});
