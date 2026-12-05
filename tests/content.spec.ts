import { expect, test } from "@playwright/test";
import { content, languages } from "../src/content";

const PHONE_RE = /(?:\+34[\s.-]?)?(?:6|7)\d{2}[\s.-]?\d{3}[\s.-]?\d{3}/;

function serialized(value: unknown) {
  return JSON.stringify(value);
}

test.describe("Contenido bilingüe", () => {
  test("ES y EN tienen la misma estructura y longitudes", () => {
    expect(languages).toEqual(["es", "en"]);
    expect(Object.keys(content.es).sort()).toEqual(Object.keys(content.en).sort());
    expect(Object.keys(content.es.hero).sort()).toEqual(Object.keys(content.en.hero).sort());
    expect(Object.keys(content.es.contact).sort()).toEqual(Object.keys(content.en.contact).sort());
    expect(Object.keys(content.es.footer).sort()).toEqual(Object.keys(content.en.footer).sort());

    expect(content.es.nav).toHaveLength(content.en.nav.length);
    expect(content.es.experience.items).toHaveLength(content.en.experience.items.length);
    expect(content.es.skills.groups).toHaveLength(content.en.skills.groups.length);
    expect(content.es.projects.items).toHaveLength(content.en.projects.items.length);
    expect(content.es.certifications.featured).toHaveLength(
      content.en.certifications.featured.length,
    );
    expect(content.es.certifications.rest).toHaveLength(content.en.certifications.rest.length);

    expect(content.es.about.paragraphs).toHaveLength(2);
    expect(content.en.about.paragraphs).toHaveLength(2);
    expect(content.es.experience.items).toHaveLength(3);
    expect(content.es.skills.groups).toHaveLength(4);
    expect(content.es.projects.items).toHaveLength(3);
    expect(content.es.certifications.featured).toHaveLength(3);
    expect(content.es.certifications.rest).toHaveLength(6);
  });

  test("no hay teléfono ni enlaces tel: en el copy", () => {
    expect(serialized(content)).not.toMatch(PHONE_RE);
    expect(serialized(content)).not.toMatch(/tel:/i);
  });

  test("el hero y el copy aprobado están en su sitio", () => {
    expect(content.es.hero.firstName).toBe("Alejandro");
    expect(content.es.hero.lastName).toBe("Blanco");
    expect(content.es.hero.role).toBe("Full-stack developer · QA automation & security");
    expect(content.es.hero.intro).toBe(
      "Desarrollo software full-stack y automatizo los tests que lo mantienen estable. Ahora en DIGITAL55.",
    );
    expect(content.en.hero.intro).toBe(
      "I build full-stack software and automate the tests that keep it stable. Currently at DIGITAL55.",
    );
    expect(content.es.contact.location).toBe("Madrid, España");
    expect(content.en.contact.location).toBe("Madrid, Spain");
    expect(content.es.footer.sourceLabel).toBe("Código fuente");
    expect(content.es.footer.sourceUrl).toBe("https://github.com/Ghostalex07/Portfolio");
  });

  test("skills y certificaciones respetan el brief", () => {
    expect(serialized(content.es.skills)).toContain("Tkinter / CustomTkinter");
    expect(serialized(content.es.skills)).not.toMatch(/Networking/i);
    expect(serialized(content.en.skills)).not.toMatch(/Networking/i);

    expect(content.es.certifications.featured.map((cert) => cert.name)).toEqual([
      "Junior Cybersecurity Analyst",
      "AZ-500",
      "AWS Academy Cloud Architecting",
    ]);
    expect(content.es.certifications.rest.map((cert) => cert.name)).toContain("SC-900");
  });

  test("proyectos y CVs apuntan a los artefactos correctos", () => {
    expect(content.es.projects.items.map((project) => project.id)).toEqual([
      "cpu8",
      "phishing-domain-detection",
      "YouMuDow",
    ]);
    expect(content.es.projects.items.map((project) => project.diagram)).toEqual([
      "cpu8",
      "phishing",
      "youmudow",
    ]);
    expect(content.es.contact.cvEs).toMatch(/-es\.pdf$/);
    expect(content.es.contact.cvEn).toMatch(/-en\.pdf$/);
    expect(content.en.contact.cvEs).toBe(content.es.contact.cvEs);
    expect(content.en.contact.cvEn).toBe(content.es.contact.cvEn);
  });
});
