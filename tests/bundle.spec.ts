import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { gzipSync } from "node:zlib";
import { expect, test } from "@playwright/test";

/**
 * Presupuesto de arranque: el JS y el CSS que bloquean la primera pintura.
 * Todos los chunks actuales son estaticos, asi que la suma de `dist/assets`
 * es el coste inicial real. Los limites son deliberadamente holgados para
 * detectar regresiones de dependencias, no variaciones de unos pocos bytes.
 */
const DIST = join(process.cwd(), "dist");
const ASSETS = join(DIST, "assets");

function gzipBytes(file: string) {
  return gzipSync(readFileSync(file)).length;
}

function assetsWith(extension: string) {
  return readdirSync(ASSETS).filter((file) => file.endsWith(extension));
}

test.describe("Presupuesto de bundle", () => {
  test("sin gsap ni motion en dependencias ni en el build", () => {
    const pkg = JSON.parse(readFileSync(join(process.cwd(), "package.json"), "utf8")) as {
      dependencies?: Record<string, string>;
      devDependencies?: Record<string, string>;
    };
    const allDeps = { ...pkg.dependencies, ...pkg.devDependencies };

    expect(allDeps.gsap, "gsap debe estar fuera de package.json").toBeUndefined();
    expect(allDeps.motion, "motion debe estar fuera de package.json").toBeUndefined();

    const js = assetsWith(".js");
    expect(js.some((file) => /gsap|motion/i.test(file)), JS_NAMES(js)).toBe(false);
  });

  test("JS inicial por debajo de 90 kB gzip", () => {
    const js = assetsWith(".js");
    const sizes = js.map((file) => ({
      file,
      gzip: gzipBytes(join(ASSETS, file)),
    }));
    const total = sizes.reduce((sum, item) => sum + item.gzip, 0);

    test.info().annotations.push({
      type: "bundle",
      description: JSON.stringify({ totalGzip: total, files: sizes }),
    });

    expect(js.length, "debe existir al menos un chunk JS").toBeGreaterThan(0);
    expect(total, `JS inicial: ${total} B gzip`).toBeLessThan(90 * 1024);
  });

  test("CSS inicial por debajo de 12 kB gzip", () => {
    const css = assetsWith(".css");
    const total = css.reduce((sum, file) => sum + gzipBytes(join(ASSETS, file)), 0);

    expect(css.length, "debe existir al menos un CSS").toBeGreaterThan(0);
    expect(total, `CSS inicial: ${total} B gzip`).toBeLessThan(12 * 1024);
  });
});

function JS_NAMES(js: string[]) {
  return `chunks JS: ${js.join(", ")}`;
}
