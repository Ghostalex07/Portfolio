import { expect, openApp, test } from "./support/harness";

const PHONE_RE =
  /(?:\+34[\s.-]?)?(?:6|7)\d{2}[\s.-]?\d{3}[\s.-]?\d{3}/;

async function content(page: Parameters<typeof openApp>[0], selector: string) {
  return page.locator(selector).getAttribute("content");
}

test.describe("Metadatos y descubrimiento", () => {
  test("ES: title, description, OG, canonical y hreflang", async ({ page }) => {
    await openApp(page, { lang: "es" });
    await expect(page.locator("h1")).toContainText("Alejandro Blanco");

    await expect(page).toHaveTitle("Alejandro Blanco — Full-stack developer, QA y seguridad");
    expect(await content(page, 'meta[name="description"]')).toContain("Madrid");
    expect(await content(page, 'meta[property="og:title"]')).toContain("Alejandro Blanco");
    expect(await content(page, 'meta[property="og:description"]')).toContain("Madrid");
    expect(await content(page, 'meta[property="og:locale"]')).toBe("es_ES");
    expect(await content(page, 'meta[property="og:locale:alternate"]')).toBe("en_US");
    expect(await content(page, 'meta[name="twitter:card"]')).toBe("summary_large_image");
    expect(await content(page, 'meta[property="og:image"]')).toBe(
      "https://ghostalex07.github.io/Portfolio/og.png",
    );

    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      "https://ghostalex07.github.io/Portfolio/",
    );
    await expect(page.locator('link[hreflang="es"]')).toHaveAttribute(
      "href",
      "https://ghostalex07.github.io/Portfolio/?lang=es",
    );
    await expect(page.locator('link[hreflang="en"]')).toHaveAttribute(
      "href",
      "https://ghostalex07.github.io/Portfolio/?lang=en",
    );
    await expect(page.locator('link[hreflang="x-default"]')).toHaveAttribute(
      "href",
      "https://ghostalex07.github.io/Portfolio/",
    );
  });

  test("EN: el selector actualiza title, description y locale", async ({ page }) => {
    await openApp(page, { lang: "es" });
    await page.locator('[data-lang="en"]').click();

    await expect(page).toHaveTitle("Alejandro Blanco — Full-stack developer, QA & security");
    expect(await content(page, 'meta[name="description"]')).toContain("Madrid");
    expect(await content(page, 'meta[property="og:title"]')).toContain("Alejandro Blanco");
    expect(await content(page, 'meta[property="og:locale"]')).toBe("en_US");
    expect(await content(page, 'meta[property="og:locale:alternate"]')).toBe("es_ES");
    expect(await content(page, 'meta[name="twitter:title"]')).toContain("Alejandro Blanco");
  });

  test("JSON-LD es válido, real y no contiene teléfono", async ({ page }) => {
    await openApp(page, { lang: "es" });
    const raw = await page.locator('script[type="application/ld+json"]').textContent();
    expect(raw).toBeTruthy();

    const json = JSON.parse(raw ?? "{}");
    expect(json["@type"]).toBe("Person");
    expect(json.name).toBe("Alejandro Blanco");
    expect(json.sameAs).toEqual(
      expect.arrayContaining([
        "https://github.com/Ghostalex07",
        "https://www.linkedin.com/in/alejandroblancojimenez/",
      ]),
    );
    expect(json.knowsAbout).toEqual(expect.arrayContaining(["QA Automation", "Playwright"]));
    expect(json.alumniOf.map((entry: { name: string }) => entry.name)).toEqual(
      expect.arrayContaining(["UNIE Universidad", "AGH University of Science and Technology"]),
    );
    expect(raw).not.toMatch(PHONE_RE);
    expect(raw).not.toMatch(/tel:/i);
  });

  test("robots conserva noai/noimageai", async ({ page }) => {
    await openApp(page, { lang: "es" });
    expect(await content(page, 'meta[name="robots"]')).toContain("noai");
    expect(await content(page, 'meta[name="robots"]')).toContain("noimageai");
  });

  test("OG image mide 1200x630", async ({ page }) => {
    await openApp(page, { lang: "es" });
    const dimensions = await page.evaluate(async () => {
      const image = new Image();
      image.src = "./og.png";
      await image.decode();
      return { width: image.naturalWidth, height: image.naturalHeight };
    });
    expect(dimensions).toEqual({ width: 1200, height: 630 });
  });

  test("404 tiene salida al portfolio", async ({ page }) => {
    const response = await page.goto("./does-not-exist");
    expect(response?.status()).toBe(404);
    await expect(page.locator("[data-home]")).toBeVisible();
    await expect(page.locator("main")).toContainText("404");
    await expect(page.locator("h1")).toBeVisible();
  });
});
