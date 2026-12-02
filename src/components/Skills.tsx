import { useReducedMotion } from "motion/react";
import { useGSAP } from "../hooks/useGSAP";

interface Skill {
  name: string;
  core?: boolean;
}

interface Category {
  label: string;
  skills: Skill[];
}

const CATEGORIES: Category[] = [
  {
    label: "Languages & Web",
    skills: [
      { name: "Python", core: true },
      { name: "Java", core: true },
      { name: "TypeScript" },
      { name: "C" },
      { name: "Bash" },
      { name: "Angular" },
      { name: "React" },
      { name: "HTML/CSS" },
    ],
  },
  {
    label: "QA & Testing",
    skills: [
      { name: "Playwright", core: true },
      { name: "Selenium", core: true },
      { name: "Gherkin / BDD" },
      { name: "API testing" },
      { name: "pytest" },
      { name: "Xray" },
      { name: "Jira" },
    ],
  },
  {
    label: "Cloud & Systems",
    skills: [
      { name: "Azure", core: true },
      { name: "AWS" },
      { name: "Docker", core: true },
      { name: "CI/CD" },
      { name: "GitHub Actions" },
      { name: "Linux", core: true },
      { name: "Maven" },
      { name: "Git" },
    ],
  },
  {
    label: "Security & Data",
    skills: [
      { name: "Threat analysis", core: true },
      { name: "Access control" },
      { name: "Firewalls" },
      { name: "Phishing detection" },
      { name: "MySQL" },
      { name: "PostgreSQL" },
    ],
  },
];

const ALL_SKILLS = CATEGORIES.flatMap((category) => category.skills);
const SKILL_COUNT = ALL_SKILLS.length;
const CORE_COUNT = ALL_SKILLS.filter((skill) => skill.core).length;

export function Skills() {
  const reduce = useReducedMotion();

  const scope = useGSAP<HTMLElement>((gsap) => {
    if (reduce) return;
    gsap.fromTo(
      ".skill-cat",
      { y: 20 },
      {
        y: 0,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: { trigger: scope.current, start: "top 70%" },
      },
    );
  }, [reduce]);

  return (
    <section
      ref={scope}
      id="skills"
      className="relative scroll-mt-24 border-t border-surface-border bg-surface-raised py-20 md:py-28"
    >
      <div className="mx-auto w-full max-w-[80rem] px-6 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-[0.3fr_1fr] lg:gap-16">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-text-muted">
              04 / Skills
            </p>
            <p className="mt-5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-text-muted">
              <span className="h-1.5 w-1.5 bg-accent" aria-hidden="true" /> core
            </p>
          </div>

          <div>
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-surface-border pb-6">
              <h2 className="text-h2 font-semibold tracking-[-0.04em] text-text-primary">
                What I work with
              </h2>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-text-muted">
                <span className="text-text-primary">{SKILL_COUNT}</span> skills /{" "}
                <span className="text-accent">{CORE_COUNT}</span> core
              </p>
            </div>

            <div className="grid gap-x-12 gap-y-10 pt-8 md:grid-cols-2">
              {CATEGORIES.map((cat, index) => (
                <div key={cat.label} className="skill-cat">
                  <div className="flex items-baseline justify-between gap-4 border-b border-surface-border pb-3">
                    <h3 className="text-h3 font-semibold tracking-tight text-text-primary">
                      {cat.label}
                    </h3>
                    <span className="font-mono text-[10px] tracking-[0.18em] text-text-muted">
                      0{index + 1}
                    </span>
                  </div>

                  <ul className="mt-2">
                    {cat.skills.map((skill) => (
                      <li
                        key={skill.name}
                        className="flex items-center gap-2.5 border-b border-surface-border/60 py-2 text-sm"
                      >
                        <span
                          className={`h-1.5 w-1.5 shrink-0 ${
                            skill.core ? "bg-accent" : "bg-surface-border"
                          }`}
                          aria-hidden="true"
                        />
                        <span className={skill.core ? "text-text-primary" : "text-text-secondary"}>
                          {skill.name}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
