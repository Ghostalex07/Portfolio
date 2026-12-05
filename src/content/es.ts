import type { Content } from "./types";

export const es: Content = {
  meta: {
    title: "Alejandro Blanco — Full-stack developer, QA y seguridad",
    description:
      "Portfolio de Alejandro Blanco, desarrollador full-stack en Madrid. Software, automatización de pruebas y seguridad.",
    ogLocale: "es_ES",
  },
  nav: [
    { href: "#main", label: "Inicio" },
    { href: "#about", label: "Sobre mí" },
    { href: "#experience", label: "Experiencia" },
    { href: "#projects", label: "Proyectos" },
    { href: "#skills", label: "Skills" },
    { href: "#contact", label: "Contacto" },
  ],
  hero: {
    firstName: "Alejandro",
    lastName: "Blanco",
    role: "Full-stack developer · QA automation & security",
    intro:
      "Desarrollo software full-stack y automatizo los tests que lo mantienen estable. Ahora en DIGITAL55.",
    primaryCta: "Ver proyectos",
    secondaryCta: "Descargar CV",
  },
  about: {
    label: "Sobre mí",
    paragraphs: [
      "Soy Alejandro, desarrollador de software en DIGITAL55 y estudiante de último año de Ingeniería Informática en UNIE. Hice un Erasmus en la AGH de Cracovia, donde trabajé con gente de distintos países y formas de construir.",
      "Me muevo entre el desarrollo full-stack y el QA: Python, Java, Angular, Playwright y Selenium. Me interesa la parte que casi nadie ve: que una funcionalidad sea comprensible, esté probada y no se rompa al siguiente cambio. También me interesa la seguridad, sobre todo la detección de phishing.",
    ],
    outside: "Fuera del trabajo: Linux, un homelab con Immich, música y gym.",
  },
  experience: {
    label: "Experiencia",
    items: [
      {
        role: "Software Developer",
        company: "DIGITAL55",
        location: "Madrid",
        start: "Jul 2026",
        end: "Presente",
        current: true,
        bullets: [
          "Desarrollo full-stack con Python, Java y Angular, incluyendo HTML y CSS.",
          "Automatizo pruebas E2E y de integración con Playwright y Selenium, con API testing y BDD/Gherkin.",
          "Gestiono casos y trazabilidad con Xray y Jira en Scrum; trabajo con Maven, Docker y Git/GitHub.",
        ],
      },
      {
        role: "IT Instructor",
        company: "Freelance",
        location: "Madrid",
        start: "Jun 2025",
        end: "Sep 2025",
        bullets: [
          "Impartí formación informática adaptada al nivel y al ritmo de cada alumno.",
          "Preparé ejercicios prácticos y resolví dudas técnicas en sesiones individuales.",
        ],
      },
      {
        role: "IT Specialist",
        company: "RTTC",
        location: "Tres Cantos",
        start: "Ene 2024",
        end: "Mar 2025",
        bullets: [
          "Presté soporte técnico a usuarios y mantuve equipos e infraestructura.",
          "Diagnostiqué y reparé incidencias de hardware y software.",
        ],
      },
    ],
  },
  skills: {
    label: "Skills",
    groups: [
      {
        id: "languages",
        title: "Lenguajes y desktop",
        items: ["Python", "Java", "TypeScript", "C", "Bash", "Tkinter / CustomTkinter"],
      },
      {
        id: "web",
        title: "Web y backend",
        items: ["Angular", "React", "HTML/CSS", "Tailwind", "MySQL", "PostgreSQL"],
      },
      {
        id: "qa",
        title: "QA y automatización",
        items: ["Playwright", "Selenium", "Gherkin", "API testing", "pytest", "Xray", "Jira"],
      },
      {
        id: "cloud",
        title: "Cloud, sistemas y seguridad",
        items: [
          "Azure",
          "AWS",
          "Docker",
          "CI/CD",
          "GitHub Actions",
          "Linux",
          "Maven",
          "Git",
          "Detección de phishing",
        ],
      },
    ],
  },
  projects: {
    label: "Proyectos",
    repoLabel: "Ver repositorio",
    items: [
      {
        id: "cpu8",
        title: "cpu8",
        description:
          "CPU von Neumann de 8 bits en Verilog, con ensamblador, desensamblador y simulador en Python. Verificada con testbenches, modelo dorado y fuzzing diferencial.",
        tags: ["Verilog", "FPGA", "Arquitectura"],
        diagram: "cpu8",
      },
      {
        id: "phishing-domain-detection",
        title: "phishing-domain-detection",
        description:
          "Pipeline que detecta dominios de phishing por similitud a partir de logs públicos de Certificate Transparency. Cada sospecha queda respaldada por un dominio base y una puntuación.",
        tags: ["Python", "Security", "CT logs"],
        diagram: "phishing",
      },
      {
        id: "YouMuDow",
        title: "YouMuDow",
        description:
          "Aplicación de escritorio para descargar música y vídeo, con GUI, CLI y cola de descargas. Metadatos, configuración persistente, cookies y tests con pytest.",
        tags: ["Python", "yt-dlp", "Desktop"],
        diagram: "youmudow",
      },
    ],
  },
  certifications: {
    label: "Certificaciones",
    featured: [
      { name: "Junior Cybersecurity Analyst", issuer: "Cisco", year: "2025", featured: true },
      { name: "AZ-500", issuer: "Microsoft", year: "2025", featured: true },
      {
        name: "AWS Academy Cloud Architecting",
        issuer: "AWS Academy",
        year: "2024",
        featured: true,
      },
    ],
    rest: [
      { name: "SC-900", issuer: "Microsoft", year: "2025" },
      { name: "MS-900", issuer: "Microsoft", year: "2024" },
      { name: "Claude Code / API / MCP / Agent Skills", issuer: "Anthropic", year: "2026" },
      { name: "Azure Security Administrator", issuer: "Experis", year: "2025" },
      { name: "International Hackathon", issuer: "Univ. Pontificia de Salamanca", year: "2025" },
      { name: "EF SET English · B2", issuer: "EF International", year: "2025" },
    ],
  },
  contact: {
    label: "Contacto",
    heading: "¿Hablamos?",
    location: "Madrid, España",
    email: "Alejandro.bj007@gmail.com",
    copy: "Copiar",
    copied: "Copiado",
    github: "https://github.com/Ghostalex07",
    linkedin: "https://www.linkedin.com/in/alejandroblancojimenez/",
    cvEs: "./cv/alejandro-blanco-cv-es.pdf",
    cvEn: "./cv/alejandro-blanco-cv-en.pdf",
  },
  error: {
    title: "Algo se rompió por mi parte.",
    body: "La página no ha podido renderizarse. Recargar suele arreglarlo; si vuelve a pasar, mándame el error de la consola.",
    reload: "Recargar",
    report: "Reportarlo",
  },
  footer: {
    copyright: "© 2026 Alejandro Blanco",
    sourceLabel: "Código fuente",
    sourceUrl: "https://github.com/Ghostalex07/Portfolio",
    backToTop: "Volver arriba",
    cvNote: "CV disponible en español e inglés.",
  },
};
