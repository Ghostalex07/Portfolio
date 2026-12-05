#!/usr/bin/env node
/**
 * Genera public/og.png (1200x630) con el mismo sistema visual del portfolio.
 * Usa Chromium de Playwright, que ya es devDependency. No necesita red.
 */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { chromium } from "@playwright/test";

const ROOT = resolve(import.meta.dirname, "..");
const font = readFileSync(
  resolve(ROOT, "node_modules/geist/dist/fonts/geist-sans/Geist-Variable.woff2"),
).toString("base64");

const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <style>
      @font-face {
        font-family: Geist;
        src: url(data:font/woff2;base64,${font}) format("woff2");
        font-weight: 100 900;
      }
      * { box-sizing: border-box; }
      html, body { width: 1200px; height: 630px; margin: 0; }
      body {
        overflow: hidden;
        background: #0b0b0c;
        color: #f2eee6;
        font-family: Geist, ui-sans-serif, system-ui, sans-serif;
        position: relative;
      }
      .grid {
        position: absolute;
        inset: 0;
        background-image:
          linear-gradient(to right, rgba(242, 238, 230, 0.055) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(242, 238, 230, 0.055) 1px, transparent 1px);
        background-size: 60px 60px;
        mask-image: radial-gradient(ellipse 85% 85% at 70% 40%, #000 35%, transparent 100%);
      }
      .frame {
        position: absolute;
        inset: 0;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        padding: 64px 72px;
      }
      .top { display: flex; align-items: center; justify-content: space-between; }
      .name { font-size: 24px; font-weight: 600; letter-spacing: -0.02em; }
      .meta { font-family: ui-monospace, "SFMono-Regular", Consolas, monospace; font-size: 14px; color: #b3ada2; }
      .middle { max-width: 980px; }
      .eyebrow {
        margin: 0 0 22px;
        color: #e8a33d;
        font-family: ui-monospace, "SFMono-Regular", Consolas, monospace;
        font-size: 15px;
        letter-spacing: 0.02em;
      }
      h1 {
        margin: 0;
        font-size: 82px;
        line-height: 0.98;
        letter-spacing: -0.055em;
        font-weight: 600;
      }
      h1 span { display: block; color: #ece6da; }
      .accent { color: #e8a33d; }
      .bottom { display: flex; align-items: flex-end; justify-content: space-between; }
      .line { width: 84px; height: 2px; background: #e8a33d; margin-bottom: 14px; }
      .url { color: #b3ada2; font-size: 18px; }
      .role { color: #b3ada2; font-size: 17px; }
    </style>
  </head>
  <body>
    <div class="grid"></div>
    <div class="frame">
      <div class="top">
        <div class="name">Alejandro Blanco</div>
        <div class="meta">Madrid, ES</div>
      </div>
      <div class="middle">
        <p class="eyebrow">Full-stack developer</p>
        <h1><span>QA automation</span><span class="accent">&amp; security.</span></h1>
      </div>
      <div class="bottom">
        <div>
          <div class="line"></div>
          <div class="url">ghostalex07.github.io/Portfolio</div>
        </div>
        <div class="role">Python · Java · Angular · Playwright</div>
      </div>
    </div>
  </body>
</html>`;

const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 1200, height: 630 },
  deviceScaleFactor: 1,
});
await page.setContent(html, { waitUntil: "load" });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({
  path: resolve(ROOT, "public/og.png"),
  type: "png",
  clip: { x: 0, y: 0, width: 1200, height: 630 },
});
await browser.close();
console.log("public/og.png regenerated (1200x630)");
