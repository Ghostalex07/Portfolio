import { createServer } from "node:http";
import { mkdir, readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { chromium } from "@playwright/test";

const DIST = new URL("../dist/", import.meta.url).pathname;
const phase = process.argv[2] === "before" ? "before" : "after";
const OUT = new URL(`../docs/screenshots/${phase}/`, import.meta.url).pathname;
const LANGS = ["es", "en"];
const WIDTHS = [1440, 1024, 768, 390, 320];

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
await mkdir(OUT, { recursive: true });

const browser = await chromium.launch();
for (const lang of LANGS) {
  for (const width of WIDTHS) {
    const height = width >= 1024 ? 900 : width >= 768 ? 1024 : 844;
    const context = await browser.newContext({
      viewport: { width, height },
      locale: lang === "es" ? "es-ES" : "en-US",
      reducedMotion: "reduce",
    });
    const page = await context.newPage();
    await page.goto(`${base}/?lang=${lang}`, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(250);
    await page.screenshot({
      path: join(OUT, `${width}-${lang}.png`),
      fullPage: true,
    });
    await context.close();
    console.log(`${width}-${lang}.png`);
  }
}

await browser.close();
server.close();
