import { ArrowUp, ArrowUpRight } from "@phosphor-icons/react";
import { useLanguage } from "../i18n/useLanguage";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-surface-border py-8">
      <div className="container-page flex flex-col gap-4 text-sm text-text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>{t.footer.copyright}</p>

        <nav aria-label={t.footer.sourceLabel} className="flex flex-wrap items-center gap-x-6 gap-y-1">
          <a
            href={t.footer.sourceUrl}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex min-h-11 items-center gap-1.5 transition-colors hover:text-accent"
          >
            {t.footer.sourceLabel}
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              weight="regular"
            />
          </a>
          <a
            href="#main"
            className="group inline-flex min-h-11 items-center gap-1.5 transition-colors hover:text-accent"
          >
            {t.footer.backToTop}
            <ArrowUp
              className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5"
              weight="regular"
            />
          </a>
        </nav>
      </div>
    </footer>
  );
}
