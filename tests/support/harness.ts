import type { Page } from "@playwright/test";
import { expect, test as base } from "@playwright/test";

/**
 * Fixture compartida por la suite.
 *
 * La app ya no habla con la API de GitHub en runtime: los repos se generan en
 * build time. Por eso aqui solo observamos, no interceptamos. Si algun test
 * detecta una peticion a api.github.com, es una regresion.
 */
export interface Fixtures {
  /** console.error y excepciones no capturadas de la pagina, en orden. */
  consoleErrors: string[];
  /** Todas las peticiones que ha hecho la pagina. */
  requests: string[];
  /** Respuestas HTTP >= 400, para detectar assets o enlaces internos rotos. */
  failedResponses: string[];
}

export const test = base.extend<Fixtures>({
  consoleErrors: async ({ page }, use) => {
    const errors: string[] = [];
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(`console.error: ${message.text()}`);
    });
    page.on("pageerror", (error) => errors.push(`uncaught exception: ${error.message}`));
    await use(errors);
  },

  requests: async ({ page }, use) => {
    const requests: string[] = [];
    page.on("request", (request) => requests.push(request.url()));
    await use(requests);
  },

  failedResponses: async ({ page }, use) => {
    const failed: string[] = [];
    page.on("response", (response) => {
      if (response.status() >= 400) {
        failed.push(`${response.status()} ${response.url()}`);
      }
    });
    await use(failed);
  },
});

export { expect };

/** Navega a la raiz del sitio servido por el webServer de Playwright. */
export async function openApp(page: Page, options: { lang?: "es" | "en" } = {}) {
  const lang = options.lang ?? "es";
  await page.addInitScript((value: string) => {
    localStorage.setItem("lang", value);
  }, lang);
  await page.goto(`/?lang=${lang}`);
}
