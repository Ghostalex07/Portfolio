import { useLanguage } from "../i18n/useLanguage";
import { Reveal } from "./ui/Reveal";
import { SectionLabel } from "./ui/SectionLabel";

export function Certifications() {
  const { t } = useLanguage();

  return (
    <section id="certs" className="section scroll-mt-24 border-t border-surface-border">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-3">
            <SectionLabel>{t.certifications.label}</SectionLabel>
          </Reveal>

          <div className="lg:col-span-8 lg:col-start-5">
            <div className="grid gap-4 md:grid-cols-3">
              {t.certifications.featured.map((cert, index) => (
                <Reveal
                  key={cert.name}
                  className="cert-reveal rounded-card border border-surface-border bg-surface-raised p-6"
                  data-featured-cert
                  style={{ transitionDelay: `${index * 60}ms` }}
                >
                  <p className="font-mono text-xs text-text-muted">
                    {cert.issuer} · {cert.year}
                  </p>
                  <h3 className="mt-3 text-xl font-medium leading-snug tracking-tight text-text-primary">
                    {cert.name}
                  </h3>
                </Reveal>
              ))}
            </div>

            <Reveal className="mt-10">
              <ul className="grid gap-x-12 md:grid-cols-2">
                {t.certifications.rest.map((cert) => (
                  <li
                    key={cert.name}
                    className="flex items-baseline justify-between gap-4 border-b border-surface-border py-4"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-text-primary">{cert.name}</p>
                      <p className="mt-0.5 text-xs text-text-muted">{cert.issuer}</p>
                    </div>
                    <span className="shrink-0 font-mono text-xs text-text-muted">{cert.year}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
