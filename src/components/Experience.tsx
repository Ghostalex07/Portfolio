import { useReducedMotion } from "motion/react";
import { useGSAP } from "../hooks/useGSAP";

const EXPERIENCE = [
  {
    role: "Software Developer",
    company: "DIGITAL55",
    period: "07/2026 — Present",
    current: true,
    points: [
      "Building full-stack features with Python, Java and Angular across backend and HTML/CSS frontends.",
      "Automating E2E and API tests with Playwright and Selenium, including BDD scenarios in Gherkin.",
      "Managing test cases and traceability in Xray, and tracking work in Jira within a Scrum team.",
      "Working with Maven builds, Docker containers and Git/GitHub.",
    ],
    stack: ["Python", "Java", "Angular", "Playwright", "Selenium", "Docker"],
  },
  {
    role: "IT Instructor",
    company: "Freelance",
    period: "06/2025 — 09/2025",
    current: false,
    points: [
      "Taught IT fundamentals adapted to each student's level.",
      "Explained technical concepts in plain language and adjusted the pace to the student.",
    ],
    stack: ["Teaching", "IT Fundamentals"],
  },
  {
    role: "IT Specialist",
    company: "RTTC",
    period: "01/2024 — 03/2025",
    current: false,
    points: [
      "Modernized outdated machines and updated aging hardware, improving the reliability of day-to-day operations.",
      "Provided specialized technical support and streamlined internal IT processes.",
    ],
    stack: ["Hardware", "SysAdmin", "Support"],
  },
];

export function Experience() {
  const reduce = useReducedMotion();

  const scope = useGSAP<HTMLElement>((gsap) => {
    if (reduce) return;
    gsap.fromTo(
      ".exp-item",
      { y: 20 },
      {
        y: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: { trigger: scope.current, start: "top 70%" },
      },
    );
  }, [reduce]);

  return (
    <section ref={scope} id="experience" className="relative scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto w-full max-w-[80rem] px-6 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-[0.3fr_1fr] lg:gap-16">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-text-muted">
              03 / Experience
            </p>
          </div>

          <div>
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-surface-border pb-6">
              <h2 className="text-h2 font-semibold tracking-[-0.04em] text-text-primary">
                Where I've worked
              </h2>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-text-muted">
                03 roles
              </p>
            </div>

            <div>
              {EXPERIENCE.map((job, index) => (
                <article
                  key={job.role}
                  className="exp-item grid gap-5 border-b border-surface-border py-8 md:grid-cols-[12rem_1fr] md:gap-10 md:py-10"
                >
                  <div>
                    <p className="font-mono text-[11px] tracking-[0.12em] text-text-muted">
                      0{index + 1} / {job.period}
                    </p>
                    <p className="mt-2 font-mono text-sm text-accent">{job.company}</p>
                    {job.current && (
                      <p className="mt-2 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-text-secondary">
                        <span className="h-1.5 w-1.5 bg-accent" aria-hidden="true" />
                        Current
                      </p>
                    )}
                  </div>

                  <div>
                    <h3 className="text-h3 font-semibold tracking-tight text-text-primary">
                      {job.role}
                    </h3>

                    <ul className="mt-5 max-w-[64ch] space-y-2.5">
                      {job.points.map((point) => (
                        <li
                          key={point}
                          className="grid grid-cols-[1rem_1fr] gap-2 text-sm leading-relaxed text-text-secondary md:text-base"
                        >
                          <span className="text-text-muted" aria-hidden="true">
                            —
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <p className="mt-6 font-mono text-[10px] uppercase leading-relaxed tracking-[0.16em] text-text-muted">
                      {job.stack.join(" / ")}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
