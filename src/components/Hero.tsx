import { useLanguage } from "../i18n/useLanguage";
import { ButtonLink } from "./ui/Button";

export function Hero() {
  const { lang, t } = useLanguage();
  const cvHref = lang === "es" ? t.contact.cvEs : t.contact.cvEn;

  return (
    <section
      aria-labelledby="hero-title"
      className="hero-grid relative flex min-h-[78svh] items-center pb-20 pt-32 md:pb-28 md:pt-40"
    >
      <div className="container-page">
        <h1 id="hero-title" className="hero-title text-text-primary">
          <span className="hero-line">{t.hero.firstName}</span>{" "}
          <span className="hero-line">{t.hero.lastName}</span>
        </h1>

        <p className="mt-7 text-sm font-medium text-accent">{t.hero.role}</p>

        <p className="hero-intro mt-6 max-w-[48ch] text-base leading-7 text-text-secondary md:text-lg md:leading-8">
          {t.hero.intro}
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-3">
          <ButtonLink href="#projects" variant="primary">
            {t.hero.primaryCta}
          </ButtonLink>
          <ButtonLink href={cvHref} variant="secondary" download>
            {t.hero.secondaryCta}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
