import { expect, openApp, test } from "./support/harness";

test.describe("Contacto", () => {
  test("muestra Madrid, email, enlaces y los dos CV", async ({ page }) => {
    await openApp(page, { lang: "es" });

    const contact = page.locator("#contact");
    await expect(page.locator("#contact-title")).toHaveText("¿Hablamos?");
    await expect(contact.getByText("Madrid, España")).toBeVisible();
    await expect(contact.locator('a[href="mailto:Alejandro.bj007@gmail.com"]')).toBeVisible();
    await expect(contact.locator('a[href="https://github.com/Ghostalex07"]')).toBeVisible();
    await expect(
      contact.locator('a[href="https://www.linkedin.com/in/alejandroblancojimenez/"]'),
    ).toBeVisible();

    await expect(contact.locator('a[href="./cv/alejandro-blanco-cv-es.pdf"]')).toHaveAttribute(
      "download",
      "",
    );
    await expect(contact.locator('a[href="./cv/alejandro-blanco-cv-en.pdf"]')).toHaveAttribute(
      "download",
      "",
    );
  });

  test("el boton copia el email al portapapeles", async ({ page }) => {
    await page.addInitScript(() => {
      Object.defineProperty(navigator, "clipboard", {
        configurable: true,
        value: {
          writeText: async (text: string) => {
            (window as unknown as { __copied: string }).__copied = text;
          },
        },
      });
    });
    await openApp(page, { lang: "es" });

    const button = page.locator("button[data-copy-email]");
    await expect(button).toHaveText("Copiar");
    await button.click();

    await expect(button).toHaveText("Copiado");
    await expect(page.locator("#contact [aria-live='polite']")).toHaveText("Copiado");
    await expect(
      page.evaluate(() => (window as unknown as { __copied?: string }).__copied),
    ).resolves.toBe("Alejandro.bj007@gmail.com");
  });

  test("el footer enlaza al codigo fuente y a volver arriba", async ({ page }) => {
    await openApp(page, { lang: "es" });

    const footer = page.locator("footer");
    await expect(footer.getByText("© 2026 Alejandro Blanco")).toBeVisible();

    const source = footer.locator('a[href="https://github.com/Ghostalex07/Portfolio"]');
    await expect(source).toHaveText("Código fuente");
    await expect(source).toHaveAttribute("target", "_blank");
    await expect(footer.locator('a[href="#main"]')).toHaveText("Volver arriba");
  });

  test("contacto y footer cambian a ingles", async ({ page }) => {
    await openApp(page, { lang: "es" });
    await page.locator('button[data-lang="en"]').click();

    const contact = page.locator("#contact");
    await expect(page.locator("#contact-title")).toHaveText("Let's talk.");
    await expect(contact.getByText("Madrid, Spain")).toBeVisible();
    await expect(contact.locator('a[href="./cv/alejandro-blanco-cv-es.pdf"]')).toHaveAccessibleName(
      "CV ES — Download CV in Spanish",
    );
    await expect(page.locator("footer")).toContainText("Source code");
    await expect(page.locator("footer")).toContainText("Back to top");
  });
});
