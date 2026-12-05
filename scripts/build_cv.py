#!/usr/bin/env python3
"""Build the two public CV PDFs without the phone number or local metadata.

The source PDFs in the repository root are personal copies and are intentionally
not published. This script is the only source of the files in public/cv/.
"""

from __future__ import annotations

from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import (
    HRFlowable,
    Paragraph,
    SimpleDocTemplate,
    Spacer,
)

ROOT = Path(__file__).resolve().parents[1]
OUT_DIR = ROOT / "public" / "cv"

INK = colors.HexColor("#161513")
MUTED = colors.HexColor("#5c574e")
ACCENT = colors.HexColor("#8a4d00")
RULE = colors.HexColor("#b8ab94")

EMAIL = "alejandro.b.j.007@gmail.com"
LINKEDIN = "https://www.linkedin.com/in/alejandroblancojimenez/"
GITHUB = "https://github.com/Ghostalex07"
PORTFOLIO = "https://ghostalex07.github.io/Portfolio/"
PHISHING = "https://github.com/Ghostalex07/phishing-domain-detection"
YOUMUDOW = "https://github.com/Ghostalex07/YouMuDow"
CPU8 = "https://github.com/Ghostalex07/cpu8"


def styles() -> dict[str, ParagraphStyle]:
    return {
        "name": ParagraphStyle(
            "Name",
            fontName="Helvetica-Bold",
            fontSize=20,
            leading=22,
            textColor=INK,
            spaceAfter=2,
        ),
        "headline": ParagraphStyle(
            "Headline",
            fontName="Helvetica",
            fontSize=8.3,
            leading=10.0,
            textColor=MUTED,
            spaceAfter=2,
        ),
        "contact": ParagraphStyle(
            "Contact",
            fontName="Helvetica",
            fontSize=7.6,
            leading=9.5,
            textColor=MUTED,
        ),
        "section": ParagraphStyle(
            "Section",
            fontName="Helvetica-Bold",
            fontSize=8.0,
            leading=9.2,
            textColor=INK,
            spaceBefore=5,
            spaceAfter=1,
        ),
        "body": ParagraphStyle(
            "Body",
            fontName="Helvetica",
            fontSize=7.8,
            leading=9.6,
            textColor=INK,
            alignment=TA_LEFT,
            spaceAfter=1,
        ),
        "bullet": ParagraphStyle(
            "Bullet",
            fontName="Helvetica",
            fontSize=7.8,
            leading=9.6,
            textColor=INK,
            leftIndent=10,
            bulletIndent=0,
            spaceAfter=0.8,
        ),
        "role": ParagraphStyle(
            "Role",
            fontName="Helvetica-Bold",
            fontSize=8.4,
            leading=9.8,
            textColor=INK,
            spaceBefore=2,
        ),
        "meta": ParagraphStyle(
            "Meta",
            fontName="Helvetica",
            fontSize=7.5,
            leading=9.1,
            textColor=MUTED,
            spaceAfter=1.2,
        ),
        "project": ParagraphStyle(
            "Project",
            fontName="Helvetica-Bold",
            fontSize=8.1,
            leading=9.4,
            textColor=INK,
            spaceBefore=2,
        ),
        "tech": ParagraphStyle(
            "Tech",
            fontName="Helvetica-Oblique",
            fontSize=7.4,
            leading=8.9,
            textColor=MUTED,
            spaceAfter=0.8,
        ),
    }


def section(title: str, s: dict[str, ParagraphStyle]):
    return [
        Paragraph(title, s["section"]),
        HRFlowable(
            width="100%",
            thickness=0.5,
            color=RULE,
            spaceBefore=0,
            spaceAfter=3,
        ),
    ]


def link(url: str, label: str) -> str:
    return f'<link href="{url}"><font color="#8a4d00">{label}</font></link>'


def build(lang: str) -> None:
    s = styles()
    is_es = lang == "es"

    if is_es:
        filename = "alejandro-blanco-cv-es.pdf"
        title = "CV — Alejandro Blanco Jiménez"
        subject = "CV — Desarrollo de software, QA y ciberseguridad"
        headline = (
            "Estudiante de Ingeniería Informática | Software Development · "
            "QA Automation · Cybersecurity"
        )
        location = "Tres Cantos, Madrid, España"
        profile = (
            "Estudiante de último año de Ingeniería Informática en UNIE, con experiencia "
            "profesional real en desarrollo de software y QA/testing. Desarrollo aplicaciones "
            "web full-stack con Python, Java y Angular, y automatizo pruebas E2E con Playwright "
            "y Selenium, incluyendo API testing y BDD con Gherkin, con gestión de casos y "
            "trazabilidad en Xray y Jira. Interés práctico en ciberseguridad, con un proyecto "
            "de detección de phishing basado en similitud de dominios. Conocimientos de "
            "Cloud/DevOps (Azure, AWS, Docker, CI/CD). Busco una posición junior en desarrollo "
            "de software, QA/automation o ciberseguridad."
        )
        experience = [
            (
                "Desarrollador de Software · DIGITAL55 · Madrid (híbrido)",
                "Jul 2026 – Actualidad · Contrato de formación",
                [
                    "Desarrollo de aplicaciones web full-stack con Python, Java y Angular, en backend y frontend con HTML/CSS.",
                    "Automatización de pruebas E2E e integración con Playwright y Selenium, incluyendo API testing y BDD con Gherkin.",
                    "Gestión de casos de prueba y trazabilidad con Xray, y seguimiento de tareas con Jira en Scrum.",
                    "Gestión de builds y dependencias con Maven, contenedores con Docker y control de versiones con Git/GitHub.",
                ],
            ),
            (
                "Profesor de Informática · Autónomo · Madrid",
                "Jun 2025 – Sep 2025",
                [
                    "Impartición de formación en informática adaptada al nivel de cada alumno."
                ],
            ),
            (
                "Especialista Informático · RTTC · Tres Cantos, Madrid (remoto)",
                "Ene 2024 – Mar 2025 · Jornada parcial",
                [
                    "Soporte técnico, gestión de infraestructuras y reparación de equipos."
                ],
            ),
        ]
        skills = [
            ("Lenguajes", "Python, Java, TypeScript, C, Bash"),
            (
                "Frameworks &amp; Web",
                "Angular, AngularJS, React, Tailwind CSS, HTML/CSS, Tkinter",
            ),
            (
                "QA &amp; Testing",
                "Playwright, Selenium, Gherkin, API Testing, pytest, Xray, Jira",
            ),
            ("Cloud &amp; DevOps", "Azure, AWS, Docker, CI/CD, GitHub Actions"),
            ("Sistemas", "Linux, Networking"),
            ("Build &amp; Tools", "Maven, Git/GitHub, Vite"),
            ("Bases de datos", "MySQL, PostgreSQL"),
            (
                "Ciberseguridad",
                "Network Defense, Access Control, Threat Analysis, Firewalls, Phishing Detection",
            ),
        ]
        projects = [
            (
                "Detección de dominios de phishing por similitud",
                PHISHING,
                "Python · NumPy · RapidFuzz · Graph Clustering · Certificate Transparency",
                [
                    "Pipeline modular que detecta dominios de phishing por typosquatting a partir de logs públicos de Certificate Transparency.",
                    "Extracción y normalización de dominios, puntuación de similitud mediante distancia de edición (RapidFuzz) y clustering por componentes conexas.",
                    "Sistema explicable: cada sospecha queda respaldada por un dominio base y su puntuación de similitud.",
                ],
            ),
            (
                "YouMuDow",
                YOUMUDOW,
                "Python · yt-dlp · Tkinter · CLI · pytest · GitHub Actions",
                [
                    "Aplicación de escritorio multiplataforma para descargar música y vídeo, con GUI, CLI y cola de descargas.",
                    "Metadatos embebidos, configuración persistente y autenticación por cookies.",
                    "Suite de tests con pytest y pipeline de CI/CD con GitHub Actions y releases automatizados.",
                ],
            ),
            (
                "CPU8 · CPU de 8 bits en Verilog",
                CPU8,
                "Verilog · SystemVerilog · Python · Ensamblador · FPGA · CI",
                [
                    "CPU von Neumann de 8 bits en Verilog sintetizable, con ensamblador, desensamblador y simulador de referencia en Python.",
                    "Verificación con testbenches, regresión contra un modelo dorado y fuzzing diferencial RTL-vs-modelo.",
                    "Sintetizada para iCEstick (iCE40HX1K); simulación sin hardware con iverilog/verilator y CI en GitHub Actions.",
                ],
            ),
        ]
        education = [
            (
                "Grado en Ingeniería Informática (último año) · UNIE Universidad",
                "2023 – 2027",
            ),
            (
                "Estancia Erasmus · Computer and Information Sciences\nAGH University of Science and Technology · Kraków, Polonia",
                "Oct 2025 – Mar 2026",
            ),
        ]
        certifications = [
            "Junior Cybersecurity Analyst · Cisco Networking Academy (mar. 2025)",
            "AWS Academy Graduate · Amazon Web Services (may. 2024)",
            "Microsoft SC-900T00-A · Microsoft (abr. 2025)",
            "Microsoft AZ-500T00-A · Microsoft (abr. 2025)",
            "Anthropic: Claude Code in Action; Building with the Claude API (ago. 2026)",
            "Anthropic: Introduction to Model Context Protocol; Introduction to Agent Skills (jul.–ago. 2026)",
        ]
        training = [
            "Administrador de Seguridad Azure · Experis (mar. 2025)",
            "Descripción de amenazas, ataques y mitigaciones básicos de ciberseguridad · Microsoft (sept. 2024)",
        ]
        languages = (
            "Español · Nativo  |  Inglés · B2 (CEFR) · EF SET Certificate (2025)"
        )
        labels = {
            "profile": "PERFIL PROFESIONAL",
            "experience": "EXPERIENCIA PROFESIONAL",
            "skills": "HABILIDADES TÉCNICAS",
            "projects": "PROYECTOS DESTACADOS",
            "education": "FORMACIÓN ACADÉMICA",
            "certs": "CERTIFICACIONES Y FORMACIÓN",
            "certifications": "Certificaciones",
            "training": "Formación",
            "languages": "IDIOMAS",
        }
    else:
        filename = "alejandro-blanco-cv-en.pdf"
        title = "CV — Alejandro Blanco Jiménez"
        subject = "CV — Software development, QA and cybersecurity"
        headline = (
            "Computer Engineering Student | Software Development · "
            "QA Automation · Cybersecurity"
        )
        location = "Tres Cantos, Madrid, Spain"
        profile = (
            "Final-year Computer Engineering student at UNIE, with real professional experience "
            "in software development and QA/testing. I build full-stack web applications with "
            "Python, Java and Angular, and automate E2E tests with Playwright and Selenium, "
            "including API testing and BDD with Gherkin, managing test cases and traceability in "
            "Xray and Jira. Practical interest in cybersecurity, with a phishing detection project "
            "based on domain similarity. Knowledge of Cloud/DevOps (Azure, AWS, Docker, CI/CD). "
            "Seeking a junior role in software development, QA/automation or cybersecurity."
        )
        experience = [
            (
                "Software Developer · DIGITAL55 · Madrid (hybrid)",
                "Jul 2026 – Present · Training contract",
                [
                    "Full-stack web application development with Python, Java and Angular, covering backend and frontend with HTML/CSS.",
                    "E2E test automation and integration with Playwright and Selenium, including API testing and BDD with Gherkin.",
                    "Test case management and traceability with Xray, and task tracking with Jira in Scrum.",
                    "Build and dependency management with Maven, Docker containers and Git/GitHub version control.",
                ],
            ),
            (
                "IT Instructor · Freelance · Madrid",
                "Jun 2025 – Sep 2025",
                ["IT training tailored to each student's level."],
            ),
            (
                "IT Specialist · RTTC · Tres Cantos, Madrid (remote)",
                "Jan 2024 – Mar 2025 · Part-time",
                ["Technical support, infrastructure management and equipment repair."],
            ),
        ]
        skills = [
            ("Languages", "Python, Java, TypeScript, C, Bash"),
            (
                "Frameworks &amp; Web",
                "Angular, AngularJS, React, Tailwind CSS, HTML/CSS, Tkinter",
            ),
            (
                "QA &amp; Testing",
                "Playwright, Selenium, Gherkin, API Testing, pytest, Xray, Jira",
            ),
            ("Cloud &amp; DevOps", "Azure, AWS, Docker, CI/CD, GitHub Actions"),
            ("Systems", "Linux, Networking"),
            ("Build &amp; Tools", "Maven, Git/GitHub, Vite"),
            ("Databases", "MySQL, PostgreSQL"),
            (
                "Cybersecurity",
                "Network Defense, Access Control, Threat Analysis, Firewalls, Phishing Detection",
            ),
        ]
        projects = [
            (
                "Similarity-Based Phishing Domain Detection",
                PHISHING,
                "Python · NumPy · RapidFuzz · Graph Clustering · Certificate Transparency",
                [
                    "Modular pipeline that detects typosquatting phishing domains from public Certificate Transparency logs.",
                    "Domain extraction and normalization, edit-distance similarity scoring (RapidFuzz) and connected-components clustering.",
                    "Explainable system: every suspicion is backed by a base domain and a similarity score.",
                ],
            ),
            (
                "YouMuDow",
                YOUMUDOW,
                "Python · yt-dlp · Tkinter · CLI · pytest · GitHub Actions",
                [
                    "Cross-platform desktop application to download music and video, with GUI, CLI and download queue.",
                    "Embedded metadata, persistent configuration and cookie-based authentication.",
                    "pytest test suite and CI/CD pipeline with GitHub Actions and automated releases.",
                ],
            ),
            (
                "CPU8 · 8-bit CPU in Verilog",
                CPU8,
                "Verilog · SystemVerilog · Python · Assembler · FPGA · CI",
                [
                    "Synthesizable 8-bit von Neumann CPU in Verilog, with assembler, disassembler and Python reference simulator.",
                    "Verification with testbenches, golden-model regression and differential RTL-vs-model fuzzing.",
                    "Synthesized for iCEstick (iCE40HX1K); hardware-free simulation with iverilog/verilator and GitHub Actions CI.",
                ],
            ),
        ]
        education = [
            (
                "Bachelor's Degree in Computer Engineering (Final Year) · UNIE University",
                "2023 – 2027",
            ),
            (
                "Erasmus Exchange · Computer and Information Sciences\nAGH University of Science and Technology · Kraków, Poland",
                "Oct 2025 – Mar 2026",
            ),
        ]
        certifications = [
            "Junior Cybersecurity Analyst · Cisco Networking Academy (Mar 2025)",
            "AWS Academy Graduate · Amazon Web Services (May 2024)",
            "Microsoft SC-900T00-A · Microsoft (Apr 2025)",
            "Microsoft AZ-500T00-A · Microsoft (Apr 2025)",
            "Anthropic: Claude Code in Action; Building with the Claude API (Aug 2026)",
            "Anthropic: Introduction to Model Context Protocol; Introduction to Agent Skills (Jul–Aug 2026)",
        ]
        training = [
            "Azure Security Administrator · Experis (Mar 2025)",
            "Cybersecurity Threats, Attacks and Mitigations · Microsoft (Sep 2024)",
        ]
        languages = (
            "Spanish · Native  |  English · B2 (CEFR) · EF SET Certificate (2025)"
        )
        labels = {
            "profile": "PROFESSIONAL PROFILE",
            "experience": "WORK EXPERIENCE",
            "skills": "TECHNICAL SKILLS",
            "projects": "FEATURED PROJECTS",
            "education": "EDUCATION",
            "certs": "CERTIFICATIONS AND TRAINING",
            "certifications": "Certifications",
            "training": "Training",
            "languages": "LANGUAGES",
        }

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    out = OUT_DIR / filename
    doc = SimpleDocTemplate(
        str(out),
        pagesize=A4,
        leftMargin=40,
        rightMargin=40,
        topMargin=28,
        bottomMargin=22,
        title=title,
        author="",
        subject=subject,
        creator="Portfolio CV builder",
        keywords="software, QA, cybersecurity, automation",
    )

    story = [
        Paragraph("Alejandro Blanco Jiménez", s["name"]),
        Paragraph(headline, s["headline"]),
        Paragraph(
            f"{location} &nbsp;|&nbsp; {link(f'mailto:{EMAIL}', EMAIL)}",
            s["contact"],
        ),
        Paragraph(
            f"{link(LINKEDIN, 'linkedin.com/in/alejandroblancojimenez')} &nbsp;·&nbsp; "
            f"{link(GITHUB, 'github.com/Ghostalex07')} &nbsp;·&nbsp; "
            f"{link(PORTFOLIO, 'ghostalex07.github.io/Portfolio')}",
            s["contact"],
        ),
        Spacer(1, 3),
        *section(labels["profile"], s),
        Paragraph(profile, s["body"]),
        *section(labels["experience"], s),
    ]

    for role, meta, bullets in experience:
        story.append(Paragraph(role, s["role"]))
        story.append(Paragraph(meta, s["meta"]))
        story.extend(Paragraph(b, s["bullet"], bulletText="•") for b in bullets)

    story.extend(section(labels["skills"], s))
    for label, items in skills:
        story.append(Paragraph(f"<b>{label}:</b> {items}", s["body"]))

    story.extend(section(labels["projects"], s))
    for name, url, tech, bullets in projects:
        story.append(Paragraph(link(url, name), s["project"]))
        story.append(Paragraph(tech, s["tech"]))
        story.extend(Paragraph(b, s["bullet"], bulletText="•") for b in bullets)

    story.extend(section(labels["education"], s))
    for degree, date in education:
        story.append(Paragraph(degree.replace("\n", "<br/>"), s["role"]))
        story.append(Paragraph(date, s["meta"]))

    story.extend(section(labels["certs"], s))
    story.append(Paragraph(f"<b>{labels['certifications']}</b>", s["body"]))
    story.extend(Paragraph(c, s["bullet"], bulletText="•") for c in certifications)
    story.append(Spacer(1, 2))
    story.append(Paragraph(f"<b>{labels['training']}</b>", s["body"]))
    story.extend(Paragraph(c, s["bullet"], bulletText="•") for c in training)

    story.extend(section(labels["languages"], s))
    story.append(Paragraph(languages, s["body"]))

    doc.build(story)
    print(f"wrote {out.relative_to(ROOT)} ({out.stat().st_size} bytes)")


if __name__ == "__main__":
    build("es")
    build("en")
