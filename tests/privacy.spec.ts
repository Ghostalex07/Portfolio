import { execFileSync } from "node:child_process";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { expect, test } from "@playwright/test";

const ROOT = process.cwd();

/** Un movil español completo, con prefijo y separadores opcionales. */
const PHONE_RE =
  /(?<!\d)(?:\+?34[\s.-]?)?(?:6|7)\d{2}[\s.-]?\d{3}[\s.-]?\d{3}(?!\d)/;
const TEL_RE = /\btel:\/\//i;
const LOCAL_PATH_RE = /(?:\/home\/|\/Users\/|[A-Za-z]:\\|alejandro-blanco-portfolio)/;
/** En el stream comprimido de un PDF, "x:\\" puede ser ruido binario; solo buscamos raices reales. */
const PDF_STRINGS_PATH_RE = /(?:\/home\/|\/Users\/|alejandro-blanco-portfolio)/;

const TEXT_EXTENSIONS = new Set([
  ".ts",
  ".tsx",
  ".js",
  ".mjs",
  ".css",
  ".html",
  ".md",
  ".txt",
  ".xml",
  ".json",
  ".webmanifest",
]);

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((entry) => {
    const path = join(dir, entry);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
}

function textFiles(): string[] {
  return [
    ...walk(join(ROOT, "src")),
    ...walk(join(ROOT, "public")),
    ...walk(join(ROOT, "scripts")),
    ...walk(join(ROOT, ".github")),
    join(ROOT, "index.html"),
    join(ROOT, "README.md"),
    join(ROOT, "AGENTS.md"),
    ...walk(join(ROOT, "docs")),
  ].filter((file) => TEXT_EXTENSIONS.has(file.slice(file.lastIndexOf("."))));
}

test.describe("Privacidad", () => {
  test("no hay telefono en el codigo, el contenido ni la documentacion", () => {
    for (const file of textFiles()) {
      const text = readFileSync(file, "utf8");
      expect(text, `${relative(ROOT, file)} no debe contener un telefono`).not.toMatch(
        PHONE_RE,
      );
    }
  });

  test("no hay enlaces tel: en la app", () => {
    const appFiles = [
      ...walk(join(ROOT, "src")),
      ...walk(join(ROOT, "public")),
      join(ROOT, "index.html"),
    ].filter((file) => TEXT_EXTENSIONS.has(file.slice(file.lastIndexOf("."))));

    for (const file of appFiles) {
      expect(readFileSync(file, "utf8"), `${relative(ROOT, file)} no debe tener tel:`).not.toMatch(
        TEL_RE,
      );
    }
  });

  test("los PDF publicados no contienen telefono ni rutas locales", () => {
    const pdfs = [
      "public/cv/alejandro-blanco-cv-es.pdf",
      "public/cv/alejandro-blanco-cv-en.pdf",
    ];

    for (const file of pdfs) {
      const text = execFileSync("pdftotext", ["-layout", file, "-"], {
        encoding: "utf8",
      });
      expect(text, `${file} no debe contener telefono`).not.toMatch(PHONE_RE);
      expect(text, `${file} no debe contener tel:`).not.toMatch(TEL_RE);
      expect(text, `${file} no debe contener etiquetas de telefono`).not.toMatch(
        /\b(?:tel[eé]fono|phone|m[oó]vil)\b/i,
      );
      expect(text).toContain("Alejandro.bj007@gmail.com");
      expect(text).toContain("linkedin.com/in/alejandroblancojimenez");
      expect(text).toContain("github.com/Ghostalex07");
      expect(text).toContain("ghostalex07.github.io/Portfolio");

      const info = execFileSync("pdfinfo", [file], { encoding: "utf8" });
      expect(info, `${file} debe tener Author vacio`).toMatch(/^Author:\s*$/m);
      expect(info, `${file} debe usar Creator neutro`).toMatch(
        /^Creator:\s+Portfolio CV builder\s*$/m,
      );
      expect(info, `${file} no debe exponer rutas locales`).not.toMatch(LOCAL_PATH_RE);
      expect(info, `${file} debe tener una pagina`).toMatch(/^Pages:\s+1\s*$/m);

      const strings = execFileSync("strings", [file], { encoding: "utf8" });
      expect(strings, `${file} no debe exponer rutas locales`).not.toMatch(
        PDF_STRINGS_PATH_RE,
      );
    }
  });

  test("los PDF originales con telefono no estan trackeados", () => {
    const tracked = execFileSync(
      "git",
      [
        "ls-files",
        "--",
        "CV_Alejandro_Blanco_Jimenez.pdf",
        "CV_Alejandro_Blanco_Jimenez_EN.pdf",
      ],
      { encoding: "utf8" },
    ).trim();

    expect(tracked).toBe("");
  });
});
