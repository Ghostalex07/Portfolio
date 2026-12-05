import { useLanguage } from "../i18n/useLanguage";
import { Reveal } from "./ui/Reveal";
import { SectionLabel } from "./ui/SectionLabel";

export function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="section scroll-mt-24 border-t border-surface-border">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <Reveal className="about-reveal lg:col-span-3">
            <SectionLabel>{t.about.label}</SectionLabel>
          </Reveal>

          <div className="lg:col-span-8 lg:col-start-5">
            <Reveal className="about-reveal">
              <p
                data-about-paragraph
                className="max-w-[65ch] text-lg leading-relaxed text-text-secondary md:text-xl md:leading-[1.65]"
              >
                {t.about.paragraphs[0]}
              </p>
            </Reveal>

            <Reveal className="about-reveal mt-6">
              <p
                data-about-paragraph
                className="max-w-[65ch] text-lg leading-relaxed text-text-secondary md:text-xl md:leading-[1.65]"
              >
                {t.about.paragraphs[1]}
              </p>
            </Reveal>

            <Reveal className="about-reveal mt-10 border-t border-surface-border pt-6">
              <p
                data-about-outside
                className="flex max-w-[65ch] items-start gap-3 text-sm leading-relaxed text-text-muted"
              >
                <span
                  aria-hidden="true"
                  className="mt-[0.55rem] h-1 w-1 shrink-0 rounded-full bg-accent"
                />
                {t.about.outside}
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
