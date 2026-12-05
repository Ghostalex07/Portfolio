import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { chromium } from "@playwright/test";

const DIST = new URL("../dist/", import.meta.url).pathname;
const OUT = new URL("../docs/screenshots/checkpoint-2/", import.meta.url).pathname;

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".woff2": "font/woff2",
  ".pdf": "application/pdf",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
};

const server = createServer(async (req, res) => {
  const url = new URL(req.url ?? "/", "http://localhost");
  const pathname = url.pathname === "/" ? "/index.html" : url.pathname;
  const file = normalize(join(DIST, pathname));

  if (!file.startsWith(normalize(DIST))) {
    res.writeHead(403).end("Forbidden");
    return;
  }

  try {
    const body = await readFile(file);
    res.writeHead(200, { "content-type": MIME[extname(file)] ?? "application/octet-stream" });
    res.end(body);
  } catch {
    res.writeHead(404).end("Not found");
  }
});

await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const { port } = server.address();
const base = `http://127.0.0.1:${port}`;

const browser = await chromium.launch();
const shots = [
  { name: "hero-1440-es", viewport: { width: 1440, height: 900 }, lang: "es" },
  { name: "hero-1440-en", viewport: { width: 1440, height: 900 }, lang: "en" },
  { name: "hero-390-es", viewport: { width: 390, height: 844 }, lang: "es" },
  { name: "hero-390-en", viewport: { width: 390, height: 844 }, lang: "en" },
];

for (const shot of shots) {
  const context = await browser.newContext({
    viewport: shot.viewport,
    locale: shot.lang === "es" ? "es-ES" : "en-US",
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  await page.goto(`${base}/?lang=${shot.lang}`, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(250);

  const hero = page.locator("section[aria-labelledby='hero-title']");
  const box = await hero.boundingBox();
  await page.screenshot({
    path: join(OUT, `${shot.name}.png`),
    clip: {
      x: 0,
      y: 0,
      width: shot.viewport.width,
      height: Math.ceil(box?.y ?? 0) + Math.ceil(box?.height ?? shot.viewport.height),
    },
  });
  await context.close();
  console.log(`${shot.name}.png`);
}

await browser.close();
server.close();
