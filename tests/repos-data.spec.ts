import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { expect, test } from "@playwright/test";
import { REPO_FALLBACK, resolveRepo, type ReposFile } from "../src/lib/repos";

const raw = readFileSync(resolve(process.cwd(), "src/data/repos.json"), "utf8");
const repos = JSON.parse(raw) as ReposFile;

test.describe("Datos de repos en build time", () => {
  test("contiene exactamente los tres proyectos destacados", () => {
    expect(Object.keys(repos.repos).sort()).toEqual([
      "YouMuDow",
      "cpu8",
      "phishing-domain-detection",
    ]);
  });

  test("cada URL apunta al repositorio real de Ghostalex07", () => {
    for (const repo of Object.values(repos.repos)) {
      expect(repo?.html_url).toMatch(/^https:\/\/github\.com\/Ghostalex07\//);
    }
  });

  test("resolveRepo usa el fallback cuando falta un repo", () => {
    expect(resolveRepo({}, "cpu8")).toEqual(REPO_FALLBACK.cpu8);
    expect(resolveRepo(repos.repos, "cpu8").html_url).toBe(
      "https://github.com/Ghostalex07/cpu8",
    );
  });

  test("el JSON no guarda descripciones, tokens ni datos personales", () => {
    const serialized = JSON.stringify(repos).toLowerCase();
    for (const forbidden of ["description", "readme", "token", "phone", "email", "author"]) {
      expect(serialized).not.toContain(forbidden);
    }
  });
});
