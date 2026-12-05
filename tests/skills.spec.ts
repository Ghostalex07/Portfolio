import { expect, openApp, test } from "./support/harness";

test.describe("Skills", () => {
  test("cuatro grupos de chips, sin barras ni porcentajes", async ({ page }) => {
    await openApp(page);

    const section = page.locator("#skills");
    const groups = section.locator("[data-skill-group]");

    await expect(groups).toHaveCount(4);
    expect(await groups.locator(".chip").count()).toBeGreaterThan(20);
    await expect(section.locator("[role='progressbar'], progress, .bar")).toHaveCount(0);

    const text = await section.innerText();
    expect(text).not.toMatch(/%/);
    expect(text).not.toMatch(/Networking/i);

    const radius = await section
      .locator(".chip")
      .first()
      .evaluate((element) => getComputedStyle(element).borderRadius);
    expect(radius).toBe("9999px");
  });

  test("Tkinter / CustomTkinter está en lenguajes y no en web", async ({ page }) => {
    await openApp(page);

    await expect(page.locator('[data-skill-group="languages"]')).toContainText(
      "Tkinter / CustomTkinter",
    );
    await expect(page.locator('[data-skill-group="web"]')).not.toContainText("Tkinter");
  });

  test("el copy cambia a inglés", async ({ page }) => {
    await openApp(page, { lang: "en" });

    const section = page.locator("#skills");
    await expect(section).toContainText("Languages & desktop");
    await expect(section).toContainText("Cloud, systems & security");
    await expect(section).not.toContainText("Lenguajes y desktop");
  });
});
