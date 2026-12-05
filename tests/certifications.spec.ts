import { expect, openApp, test } from "./support/harness";

test.describe("Certificaciones", () => {
  test("tres destacadas y SC-900 en la lista compacta", async ({ page }) => {
    await openApp(page);

    const featured = page.locator("[data-featured-cert]");
    await expect(featured).toHaveCount(3);
    await expect(featured.nth(0)).toContainText("Junior Cybersecurity Analyst");
    await expect(featured.nth(1)).toContainText("AZ-500");
    await expect(featured.nth(2)).toContainText("AWS Academy Cloud Architecting");
    await expect(featured.filter({ hasText: "SC-900" })).toHaveCount(0);

    const rest = page.locator("#certs li");
    await expect(rest).toHaveCount(6);
    await expect(rest.filter({ hasText: "SC-900" })).toHaveCount(1);
  });

  test("la lista compacta conserva emisor y año", async ({ page }) => {
    await openApp(page);

    const rest = page.locator("#certs li");
    await expect(rest.filter({ hasText: "MS-900" })).toContainText("Microsoft");
    await expect(rest.filter({ hasText: "Claude Code" })).toContainText("Anthropic");
    await expect(rest.filter({ hasText: "EF SET" })).toContainText("2025");
  });

  test("el copy cambia a inglés", async ({ page }) => {
    await openApp(page, { lang: "en" });

    await expect(page.locator("#certs")).toContainText("Certifications");
    await expect(page.locator("#certs")).toContainText("International Hackathon");
    await expect(page.locator("#certs")).not.toContainText("Certificaciones");
  });
});
