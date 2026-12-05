import { expect, openApp, test } from "./support/harness";

test.describe("Bilingue ES/EN", () => {
  test("el selector cambia copy, lang, URL, storage y CV", async ({ page }) => {
    await openApp(page, { lang: "es" });

    await expect(page.locator("html")).toHaveAttribute("lang", "es");
    await expect(page.locator(".hero-intro")).toHaveText(
      "Desarrollo software full-stack y automatizo los tests que lo mantienen estable. Ahora en DIGITAL55.",
    );
    await expect(page.locator("a[href='#projects'].btn-primary")).toHaveText("Ver proyectos");

    await page.locator('button[data-lang="en"]').click();

    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.locator(".hero-intro")).toHaveText(
      "I build full-stack software and automate the tests that keep it stable. Currently at DIGITAL55.",
    );
    await expect(page.locator("a[href='#projects'].btn-primary")).toHaveText("View projects");
    await expect(page.locator("section[aria-labelledby='hero-title'] a[download]")).toHaveAttribute(
      "href",
      "./cv/alejandro-blanco-cv-en.pdf",
    );
    await expect(page).toHaveTitle("Alejandro Blanco — Full-stack developer, QA & security");

    const state = await page.evaluate(() => ({
      stored: localStorage.getItem("lang"),
      url: window.location.search,
      description: document.querySelector('meta[name="description"]')?.getAttribute("content"),
    }));

    expect(state.stored).toBe("en");
    expect(state.url).toContain("lang=en");
    expect(state.description).toContain("Software, test automation and security");
  });

  test("la eleccion persiste al recargar", async ({ page }) => {
    await openApp(page, { lang: "es" });
    await page.locator('button[data-lang="en"]').click();
    await page.reload();

    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.locator(".hero-intro")).toContainText("Currently at DIGITAL55");
  });

  test("el parametro de URL gana sobre localStorage", async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem("lang", "es"));
    await page.goto("/?lang=en");

    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.locator(".hero-intro")).toContainText("Currently at DIGITAL55");
  });
});
