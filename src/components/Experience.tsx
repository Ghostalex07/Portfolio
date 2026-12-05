import { useLanguage } from "../i18n/useLanguage";
import { Reveal } from "./ui/Reveal";
import { SectionLabel } from "./ui/SectionLabel";

export function Experience() {
  const { t } = useLanguage();

  return (
    <section id="experience" className="section scroll-mt-24 border-t border-surface-border">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-3">
            <SectionLabel>{t.experience.label}</SectionLabel>
          </Reveal>

          <div className="relative lg:col-span-8 lg:col-start-5">
            <div
              aria-hidden="true"
              className="absolute bottom-8 left-[3px] top-8 w-px bg-surface-border"
            />

            {t.experience.items.map((job, index) => (
              <Reveal
                key={`${job.company}-${job.start}`}
                className="exp-item relative border-b border-surface-border py-8 pl-8 last:border-b-0 last:pb-0 md:grid md:grid-cols-[150px_1fr] md:gap-8 md:pl-10"
                style={{ transitionDelay: `${index * 60}ms` }}
              >
                <span
                  aria-hidden="true"
                  data-current={job.current ? "true" : undefined}
                  className={`absolute left-0 top-[2.35rem] h-[7px] w-[7px] -translate-x-[3px] rounded-full ${
                    job.current ? "bg-accent" : "bg-surface-border"
                  }`}
                />

                <div>
                  <p
                    data-date
                    className="whitespace-nowrap font-mono text-[13px] leading-6 tracking-[0.01em] text-text-muted"
                  >
                    {job.start} — {job.end}
                  </p>
                </div>

                <div>
                  <h3 className="text-[1.25rem] font-medium tracking-[-0.02em] text-text-primary">
                    {job.role}
                  </h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-text-muted">
                    {job.company} · {job.location}
                  </p>

                  <ul className="mt-5 max-w-[62ch] space-y-2.5">
                    {job.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="grid grid-cols-[0.75rem_1fr] gap-2 text-[15px] leading-relaxed text-text-secondary"
                      >
                        <span aria-hidden="true" className="text-text-muted">
                          ·
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
