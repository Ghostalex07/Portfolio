import { expect, openApp, test } from "./support/harness";

const ASSETS = [
  "/favicon.svg",
  "/og.png",
  "/robots.txt",
  "/sitemap.xml",
  "/ai.txt",
  "/humans.txt",
  "/.well-known/security.txt",
];

test.describe("Enlaces y assets", () => {
  test("los anclas internas apuntan a secciones existentes", async ({ page }) => {
    await openApp(page, { lang: "es" });
    const anchors = await page.$$eval('a[href^="#"]', (links) =>
      links.map((link) => link.getAttribute("href") ?? ""),
    );
    expect(anchors.length).toBeGreaterThan(0);
    for (const anchor of new Set(anchors)) {
      expect(await page.locator(anchor).count(), `ancla rota: ${anchor}`).toBeGreaterThan(0);
    }
  });

  test("GitHub, LinkedIn, email y código fuente son reales", async ({ page }) => {
    await openApp(page, { lang: "es" });
    await expect(page.locator('a[href="https://github.com/Ghostalex07"]').first()).toBeVisible();
    await expect(
      page.locator('a[href="https://www.linkedin.com/in/alejandroblancojimenez/"]').first(),
    ).toBeVisible();
    await expect(
      page.locator('a[href="mailto:Alejandro.bj007@gmail.com"]').first(),
    ).toBeVisible();
    await expect(
      page.locator('a[href="https://github.com/Ghostalex07/Portfolio"]').first(),
    ).toBeVisible();
  });

  test("los CVs se sirven como PDF", async ({ page }) => {
    for (const path of [
      "/cv/alejandro-blanco-cv-es.pdf",
      "/cv/alejandro-blanco-cv-en.pdf",
    ]) {
      const response = await page.request.get(path);
      expect(response.status(), path).toBe(200);
      expect(response.headers()["content-type"], path).toContain("application/pdf");
      expect((await response.body()).subarray(0, 4).toString(), path).toBe("%PDF");
    }
  });

  test("assets públicos responden y no hay enlaces inseguros", async ({ page }) => {
    await openApp(page, { lang: "es" });
    for (const path of ASSETS) {
      const response = await page.request.get(path);
      expect(response.status(), path).toBe(200);
    }

    const links = await page.$$eval("a[href]", (anchors) =>
      anchors.map((anchor) => anchor.getAttribute("href") ?? ""),
    );
    expect(links.filter((href) => href.startsWith("http://"))).toEqual([]);
    expect(links.filter((href) => href.startsWith("tel:"))).toEqual([]);
  });
});
