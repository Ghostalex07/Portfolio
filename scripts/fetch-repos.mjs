#!/usr/bin/env node
/**
 * Descarga los metadatos públicos de los tres proyectos destacados.
 *
 * Se ejecuta antes del build (local o GitHub Actions). La app nunca llama a la
 * API de GitHub desde el navegador. Si la red o el token fallan, deja el JSON
 * existente intacto y sale con 0 para no romper el deploy.
 *
 * Uso:
 *   node scripts/fetch-repos.mjs
 *   node scripts/fetch-repos.mjs --check
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const ROOT = resolve(import.meta.dirname, "..");
const OUTPUT = resolve(ROOT, "src/data/repos.json");
const OWNER = "Ghostalex07";
const REPOS = ["cpu8", "phishing-domain-detection", "YouMuDow"];
const API = process.env.GITHUB_API_URL ?? "https://api.github.com";
const TOKEN = process.env.GITHUB_TOKEN;

function readExisting() {
  if (!existsSync(OUTPUT)) return null;
  try {
    return JSON.parse(readFileSync(OUTPUT, "utf8"));
  } catch {
    return null;
  }
}

function validate(data) {
  if (!data || typeof data !== "object" || !data.repos || typeof data.repos !== "object") {
    return false;
  }
  const ids = Object.keys(data.repos).sort();
  if (JSON.stringify(ids) !== JSON.stringify([...REPOS].sort())) return false;
  return Object.values(data.repos).every(
    (repo) =>
      repo &&
      typeof repo === "object" &&
      typeof repo.html_url === "string" &&
      repo.html_url.startsWith(`https://github.com/${OWNER}/`),
  );
}

if (process.argv.includes("--check")) {
  const data = readExisting();
  if (!validate(data)) {
    console.error("[repos] src/data/repos.json no es válido");
    process.exit(1);
  }
  console.log("[repos] JSON válido");
  process.exit(0);
}

async function fetchRepo(name) {
  const response = await fetch(`${API}/repos/${OWNER}/${name}`, {
    headers: {
      Accept: "application/vnd.github+json",
      "User-Agent": "alejandro-portfolio-build",
      ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {}),
    },
    signal: AbortSignal.timeout(8000),
  });

  if (!response.ok) {
    throw new Error(`${name}: HTTP ${response.status}`);
  }

  const repo = await response.json();
  if (!repo || typeof repo.html_url !== "string") {
    throw new Error(`${name}: respuesta sin html_url`);
  }

  return {
    html_url: repo.html_url,
    language: typeof repo.language === "string" ? repo.language : null,
    stargazers_count: Number.isFinite(repo.stargazers_count) ? repo.stargazers_count : 0,
    pushed_at: typeof repo.pushed_at === "string" ? repo.pushed_at : null,
  };
}

try {
  const entries = await Promise.all(REPOS.map(async (name) => [name, await fetchRepo(name)]));
  const data = {
    generatedAt: new Date().toISOString(),
    repos: Object.fromEntries(entries),
  };

  if (!validate(data)) {
    throw new Error("la respuesta no pasó la validación");
  }

  writeFileSync(OUTPUT, `${JSON.stringify(data, null, 2)}\n`);
  console.log(`[repos] ${REPOS.length} repos actualizados en src/data/repos.json`);
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.warn(`[repos] no se pudo actualizar (${message}); se mantiene el JSON actual`);
  process.exit(0);
}
