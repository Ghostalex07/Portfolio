import { expect, openApp, test } from "./support/harness";

const CVS = [
  "./cv/alejandro-blanco-cv-es.pdf",
  "./cv/alejandro-blanco-cv-en.pdf",
] as const;

test.describe("CVs", () => {
  test("los dos PDF se sirven y son PDF reales", async ({ request }) => {
    for (const file of CVS) {
      const response = await request.get(file);
      expect(response.status(), `${file} status`).toBe(200);
      expect(response.headers()["content-type"], `${file} content-type`).toContain(
        "application/pdf",
      );

      const body = await response.body();
      expect(body.subarray(0, 4).toString(), `${file} magic`).toBe("%PDF");
      expect(body.length, `${file} size`).toBeGreaterThan(5_000);
    }
  });

  test("el hero descarga el CV del idioma activo", async ({ page }) => {
    await openApp(page, { lang: "es" });

    const heroCv = page.locator("section[aria-labelledby='hero-title'] a[download]");
    await expect(heroCv).toHaveAttribute("href", "./cv/alejandro-blanco-cv-es.pdf");
    await expect(heroCv).toHaveAttribute("download", "");

    await page.locator('button[data-lang="en"]').click();
    await expect(heroCv).toHaveAttribute("href", "./cv/alejandro-blanco-cv-en.pdf");
  });

  test("contacto ofrece siempre las dos versiones", async ({ page }) => {
    await openApp(page, { lang: "es" });

    const contact = page.locator("#contact");
    await expect(contact.locator('a[href="./cv/alejandro-blanco-cv-es.pdf"]')).toBeVisible();
    await expect(contact.locator('a[href="./cv/alejandro-blanco-cv-en.pdf"]')).toBeVisible();
  });
});
