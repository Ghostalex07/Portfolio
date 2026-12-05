import { expect, openApp, test } from "./support/harness";

const PROJECTS = [
  {
    id: "cpu8",
    url: "https://github.com/Ghostalex07/cpu8",
  },
  {
    id: "phishing-domain-detection",
    url: "https://github.com/Ghostalex07/phishing-domain-detection",
  },
  {
    id: "YouMuDow",
    url: "https://github.com/Ghostalex07/YouMuDow",
  },
] as const;

test.describe("Proyectos destacados", () => {
  test("renderiza las tres tarjetas con diagrama, tags y enlace real", async ({ page }) => {
    await openApp(page);

    const cards = page.locator("#projects .proj-card");
    await expect(cards).toHaveCount(3);

    for (const project of PROJECTS) {
      const card = page.locator(`.proj-card[data-repo="${project.id}"]`);
      await expect(card).toBeVisible();
      await expect(card.locator("[data-diagram]")).toHaveCount(1);
      await expect(card.locator(".chip")).toHaveCount(3);
      await expect(card.locator("a[data-repo-link]")).toHaveAttribute("href", project.url);
    }
  });

  test("no hace fetch de GitHub ni lee cache antigua en el navegador", async ({
    page,
    requests,
    failedResponses,
  }) => {
    await openApp(page);
    await page.locator("#projects").scrollIntoViewIfNeeded();
    await page.waitForTimeout(250);

    expect(
      requests.filter((url) => url.includes("api.github.com")),
      "la pagina no debe pedir datos a la API de GitHub en runtime",
    ).toEqual([]);
    expect(failedResponses, "no debe haber assets ni enlaces internos con 404").toEqual([]);

    const legacyKeys = await page.evaluate(() =>
      Object.keys(localStorage).filter((key) => key.toLowerCase().includes("github")),
    );
    expect(legacyKeys).toEqual([]);
  });

  test("el diagrama de phishing usa un dominio ficticio, no una marca real", async ({ page }) => {
    await openApp(page);

    const diagram = page.locator('[data-diagram="phishing"]');
    const text = (await diagram.textContent()) ?? "";

    expect(text).toContain("mibanco.es");
    expect(text).toMatch(/mibanco-login\.es|mibancoo\.es|rnibanco\.es/);
    expect(text).not.toMatch(/paypal|google|microsoft|amazon|bbva|santander/i);
  });
});
