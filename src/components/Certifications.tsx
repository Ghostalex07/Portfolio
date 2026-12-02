import { useReducedMotion } from "motion/react";
import { useGSAP } from "../hooks/useGSAP";

const CERTIFICATIONS = [
  { title: "Junior Cybersecurity Analyst", issuer: "Cisco", year: "2025", featured: true },
  { title: "AZ-500 · Azure Security", issuer: "Microsoft", year: "2025", featured: true },
  { title: "SC-900 · Security & Identity", issuer: "Microsoft", year: "2025", featured: false },
  { title: "MS-900 · M365 Fundamentals", issuer: "Microsoft", year: "2024", featured: false },
  {
    title: "AWS Academy · Cloud Architecting",
    issuer: "Amazon Web Services",
    year: "2024",
    featured: false,
  },
  {
    title: "Claude Code, API, MCP & Agent Skills",
    issuer: "Anthropic",
    year: "2026",
    featured: false,
  },
  {
    title: "Azure Security Administrator",
    issuer: "Experis",
    year: "2025",
    featured: false,
  },
  {
    title: "International Hackathon",
    issuer: "Univ. Pontificia de Salamanca",
    year: "2025",
    featured: false,
  },
  {
    title: "EF SET English · B2",
    issuer: "EF International",
    year: "2025",
    featured: false,
  },
];

export function Certifications() {
  const reduce = useReducedMotion();
  const featured = CERTIFICATIONS.filter((cert) => cert.featured);
  const rest = CERTIFICATIONS.filter((cert) => !cert.featured);

  const scope = useGSAP<HTMLElement>((gsap) => {
    if (reduce) return;
    gsap.fromTo(
      ".cert-reveal",
      { y: 20 },
      {
        y: 0,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.06,
        scrollTrigger: { trigger: scope.current, start: "top 70%" },
      },
    );
  }, [reduce]);

  return (
    <section
      ref={scope}
      id="certs"
      className="relative scroll-mt-24 border-t border-surface-border py-20 md:py-28"
    >
      <div className="mx-auto w-full max-w-[80rem] px-6 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-[0.3fr_1fr] lg:gap-16">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-text-muted">
              06 / Credentials
            </p>
          </div>

          <div>
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-surface-border pb-6">
              <h2 className="text-h2 font-semibold tracking-[-0.04em] text-text-primary">
                Credentials
              </h2>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-text-muted">
                {CERTIFICATIONS.length} credentials
              </p>
            </div>

            <div>
              {featured.map((cert, index) => (
                <div
                  key={cert.title}
                  className="cert-reveal grid gap-3 border-b border-surface-border py-7 sm:grid-cols-[3rem_1fr] sm:gap-6 md:py-9"
                >
                  <span className="font-mono text-[10px] tracking-[0.18em] text-accent">
                    0{index + 1}
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-text-muted">
                      {cert.issuer} · {cert.year}
                    </p>
                    <h3 className="mt-2 max-w-[24ch] text-display-sm font-semibold leading-[1.1] tracking-[-0.03em] text-text-primary">
                      {cert.title}
                    </h3>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid gap-x-12 sm:grid-cols-2">
              {rest.map((cert, index) => (
                <div
                  key={cert.title}
                  className="cert-reveal grid grid-cols-[2rem_1fr] gap-3 border-b border-surface-border py-4"
                >
                  <span className="font-mono text-[10px] tracking-[0.16em] text-text-muted">
                    0{index + 3}
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-text-muted">
                      {cert.issuer} · {cert.year}
                    </p>
                    <h3 className="mt-1 text-sm font-medium leading-snug text-text-primary">
                      {cert.title}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
