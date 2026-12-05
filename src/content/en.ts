import type { Content } from "./types";

export const en: Content = {
  meta: {
    title: "Alejandro Blanco — Full-stack developer, QA & security",
    description:
      "Portfolio of Alejandro Blanco, full-stack developer in Madrid. Software, test automation and security.",
    ogLocale: "en_US",
  },
  nav: [
    { href: "#main", label: "Home" },
    { href: "#about", label: "About" },
    { href: "#experience", label: "Experience" },
    { href: "#projects", label: "Projects" },
    { href: "#skills", label: "Skills" },
    { href: "#contact", label: "Contact" },
  ],
  hero: {
    firstName: "Alejandro",
    lastName: "Blanco",
    role: "Full-stack developer · QA automation & security",
    intro:
      "I build full-stack software and automate the tests that keep it stable. Currently at DIGITAL55.",
    primaryCta: "View projects",
    secondaryCta: "Download CV",
  },
  about: {
    label: "About",
    paragraphs: [
      "I'm Alejandro, a software developer at DIGITAL55 and a final-year Computer Engineering student at UNIE. I did an Erasmus at AGH in Kraków, where I worked with people from different countries and different ways of building.",
      "I move between full-stack development and QA: Python, Java, Angular, Playwright and Selenium. I care about the part almost nobody sees: that a feature is understandable, tested and doesn't break with the next change. I'm also interested in security, especially phishing detection.",
    ],
    outside: "Outside work: Linux, a homelab running Immich, music, and the gym.",
  },
  experience: {
    label: "Experience",
    items: [
      {
        role: "Software Developer",
        company: "DIGITAL55",
        location: "Madrid",
        start: "Jul 2026",
        end: "Present",
        current: true,
        bullets: [
          "Build full-stack features with Python, Java and Angular, including HTML and CSS.",
          "Automate end-to-end and integration tests with Playwright and Selenium, plus API testing and BDD/Gherkin.",
          "Manage cases and traceability with Xray and Jira in Scrum; work with Maven, Docker and Git/GitHub.",
        ],
      },
      {
        role: "IT Instructor",
        company: "Freelance",
        location: "Madrid",
        start: "Jun 2025",
        end: "Sep 2025",
        bullets: [
          "Taught computer skills adapted to each student's level and pace.",
          "Prepared practical exercises and answered technical questions in one-to-one sessions.",
        ],
      },
      {
        role: "IT Specialist",
        company: "RTTC",
        location: "Tres Cantos",
        start: "Jan 2024",
        end: "Mar 2025",
        bullets: [
          "Provided user support and maintained equipment and infrastructure.",
          "Diagnosed and repaired hardware and software issues.",
        ],
      },
    ],
  },
  skills: {
    label: "Skills",
    groups: [
      {
        id: "languages",
        title: "Languages & desktop",
        items: ["Python", "Java", "TypeScript", "C", "Bash", "Tkinter / CustomTkinter"],
      },
      {
        id: "web",
        title: "Web & backend",
        items: ["Angular", "React", "HTML/CSS", "Tailwind", "MySQL", "PostgreSQL"],
      },
      {
        id: "qa",
        title: "QA & automation",
        items: ["Playwright", "Selenium", "Gherkin", "API testing", "pytest", "Xray", "Jira"],
      },
      {
        id: "cloud",
        title: "Cloud, systems & security",
        items: [
          "Azure",
          "AWS",
          "Docker",
          "CI/CD",
          "GitHub Actions",
          "Linux",
          "Maven",
          "Git",
          "Phishing detection",
        ],
      },
    ],
  },
  projects: {
    label: "Projects",
    repoLabel: "View repository",
    items: [
      {
        id: "cpu8",
        title: "cpu8",
        description:
          "8-bit von Neumann CPU in Verilog, with assembler, disassembler and a Python reference simulator. Verified with testbenches, golden-model regression and differential fuzzing.",
        tags: ["Verilog", "FPGA", "Architecture"],
        diagram: "cpu8",
      },
      {
        id: "phishing-domain-detection",
        title: "phishing-domain-detection",
        description:
          "Pipeline that detects phishing domains by similarity from public Certificate Transparency logs. Every suspicion is backed by a base domain and a score.",
        tags: ["Python", "Security", "CT logs"],
        diagram: "phishing",
      },
      {
        id: "YouMuDow",
        title: "YouMuDow",
        description:
          "Desktop app to download music and video, with a GUI, CLI and download queue. Metadata, persistent config, cookies and pytest tests.",
        tags: ["Python", "yt-dlp", "Desktop"],
        diagram: "youmudow",
      },
    ],
  },
  certifications: {
    label: "Certifications",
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
    label: "Contact",
    heading: "Let's talk.",
    location: "Madrid, Spain",
    email: "Alejandro.bj007@gmail.com",
    copy: "Copy",
    copied: "Copied",
    github: "https://github.com/Ghostalex07",
    linkedin: "https://www.linkedin.com/in/alejandroblancojimenez/",
    cvEs: "./cv/alejandro-blanco-cv-es.pdf",
    cvEn: "./cv/alejandro-blanco-cv-en.pdf",
  },
  error: {
    title: "Something broke on my side.",
    body: "The page failed to render. Reloading usually fixes it; if it happens again, send me the console error.",
    reload: "Reload",
    report: "Report it",
  },
  footer: {
    copyright: "© 2026 Alejandro Blanco",
    sourceLabel: "Source code",
    sourceUrl: "https://github.com/Ghostalex07/Portfolio",
    backToTop: "Back to top",
    cvNote: "CV available in Spanish and English.",
  },
};
