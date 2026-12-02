import { useReducedMotion } from "motion/react";
import { useGSAP } from "../hooks/useGSAP";

const PRINCIPLES = [
  {
    lead: "Ship in public",
    rest: "Most of what I build ends up on GitHub, for better or worse.",
  },
  {
    lead: "Test the failure path",
    rest: "My phishing detector started as an experiment in how models break.",
  },
  {
    lead: "Model the threat first",
    rest: "Security is a design constraint, not a final checklist.",
  },
];

const EDUCATION = [
  {
    school: "UNIE Universidad",
    period: "2023 — 2027",
    degree: "Bachelor's Degree in Computer Engineering",
    detail:
      "Cybersecurity & Blockchain specialization. Cloud Computing on AWS and Azure. AI & Data Analysis.",
    current: true,
  },
  {
    school: "AGH University",
    period: "10/2025 — 03/2026",
    degree: "Erasmus Exchange · Computer and Information Sciences",
    detail: "Kraków, Poland.",
    current: false,
  },
  {
    school: "Colegio Nuestra Senora de la Merced",
    period: "2021 — 2023",
    degree: "Technological Baccalaureate",
    detail: "",
    current: false,
  },
];

export function About() {
  const reduce = useReducedMotion();

  const scope = useGSAP<HTMLElement>((gsap) => {
    if (reduce) return;

    gsap.fromTo(
      ".about-reveal",
      { y: 24 },
      {
        y: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.1,
        scrollTrigger: { trigger: scope.current, start: "top 75%" },
      },
    );
  }, [reduce]);

  return (
    <section
      ref={scope}
      id="about"
      className="relative scroll-mt-24 border-t border-surface-border bg-surface-raised py-20 md:py-32"
    >
      <div className="mx-auto w-full max-w-[80rem] px-6 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-[0.3fr_1fr] lg:gap-16">
          <div className="about-reveal self-start lg:sticky lg:top-24">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-text-muted">
              02 / About
            </p>
            <p className="mt-5 max-w-[20ch] text-sm leading-relaxed text-text-muted">
              The short version: I like systems that survive contact with reality.
            </p>
          </div>

          <div>
            <h2 className="about-reveal max-w-[20ch] text-balance text-display font-semibold leading-[1.02] tracking-[-0.045em]">
              I learned how systems fail. Now I build them to{" "}
              <span className="text-accent">hold.</span>
            </h2>

            <div className="mt-12 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
              <div className="space-y-5">
                <p className="about-reveal max-w-[58ch] text-base leading-relaxed text-text-secondary md:text-lg">
                  I started in IT support, keeping machines alive. At RTTC I modernised outdated
                  hardware and learned where infrastructure actually breaks — the practical lesson a
                  classroom can't teach. That is how I approach software now: understand the failure
                  path before adding features.
                </p>
                <p className="about-reveal max-w-[58ch] text-base leading-relaxed text-text-secondary md:text-lg">
                  Today I'm finishing a Computer Engineering degree at UNIE, including an Erasmus
                  exchange at AGH in Kraków, while working as a software developer at DIGITAL55. I
                  build full-stack features in Python, Java and Angular, and automate E2E and API
                  tests with Playwright, Selenium and Gherkin. Security is the thread: I try to think
                  like an attacker before I ship.
                </p>
              </div>

              <ul className="about-reveal self-start border-t border-surface-border">
                {PRINCIPLES.map((principle, index) => (
                  <li
                    key={principle.lead}
                    className="border-b border-surface-border py-4 text-sm leading-relaxed text-text-muted"
                  >
                    <span className="mb-1 block font-mono text-[10px] tracking-[0.18em] text-accent">
                      0{index + 1}
                    </span>
                    <span className="font-medium text-text-primary">{principle.lead}</span>{" "}
                    {principle.rest}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-20 grid gap-8 border-t border-surface-border pt-8 md:mt-28 lg:grid-cols-[0.3fr_1fr] lg:gap-16">
          <h3 className="about-reveal font-mono text-[10px] uppercase tracking-[0.22em] text-text-muted">
            Education
          </h3>

          <div className="grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {EDUCATION.map((entry) => (
              <article key={entry.school} className="about-reveal">
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t border-surface-border pt-4">
                  <h4 className="text-h3 font-semibold tracking-tight text-text-primary">
                    {entry.school}
                  </h4>
                  <p className="font-mono text-[10px] tracking-[0.16em] text-accent">
                    {entry.period}
                  </p>
                </div>

                <p className="mt-2 text-sm leading-relaxed text-text-secondary">{entry.degree}</p>

                {entry.detail && (
                  <p className="mt-3 max-w-[44ch] text-sm leading-relaxed text-text-muted">
                    {entry.detail}
                  </p>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
