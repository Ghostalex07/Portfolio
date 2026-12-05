import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  DownloadSimple,
  MapPin,
} from "@phosphor-icons/react";
import { useLanguage } from "../i18n/useLanguage";
import { Reveal } from "./ui/Reveal";
import { SectionLabel } from "./ui/SectionLabel";

function copyWithFallback(value: string) {
  if (navigator.clipboard?.writeText) {
    return navigator.clipboard.writeText(value);
  }

  const textarea = document.createElement("textarea");
  textarea.value = value;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();

  try {
    document.execCommand("copy");
  } finally {
    document.body.removeChild(textarea);
  }

  return Promise.resolve();
}

export function Contact() {
  const { lang, t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const copyEmail = async () => {
    try {
      await copyWithFallback(t.contact.email);
      setCopied(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      // The mailto link remains available if the clipboard is blocked.
    }
  };

  const cvAria =
    lang === "es"
      ? { es: "Descargar CV en español", en: "Descargar CV en inglés" }
      : { es: "Download CV in Spanish", en: "Download CV in English" };

  return (
    <section
      id="contact"
      className="section scroll-mt-24 border-t border-surface-border"
      aria-labelledby="contact-title"
    >
      <div className="container-page grid gap-10 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-3">
          <SectionLabel>{t.contact.label}</SectionLabel>
        </div>

        <div className="md:col-span-8 md:col-start-5">
          <Reveal className="contact-reveal">
            <h2
              id="contact-title"
              className="max-w-[14ch] text-balance text-4xl font-semibold tracking-[-0.04em] text-text-primary md:text-6xl"
            >
              {t.contact.heading}
            </h2>

            <p className="mt-5 inline-flex items-center gap-2 font-mono text-[13px] text-text-muted">
              <MapPin className="h-4 w-4 shrink-0 text-accent" weight="regular" />
              {t.contact.location}
            </p>

            <div className="mt-10 border-t border-surface-border pt-8">
              <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-5">
                <a
                  href={`mailto:${t.contact.email}`}
                  className="text-xl font-medium tracking-[-0.02em] text-text-primary underline decoration-surface-border underline-offset-[6px] transition-colors hover:text-accent hover:decoration-accent md:text-2xl"
                >
                  {t.contact.email}
                </a>

                <button
                  type="button"
                  onClick={copyEmail}
                  data-copy-email
                  aria-label={`${t.contact.copy}: ${t.contact.email}`}
                  className="btn btn-secondary min-h-11 gap-2 px-4 text-sm"
                >
                  {copied ? (
                    <Check className="h-4 w-4" weight="bold" />
                  ) : (
                    <Copy className="h-4 w-4" weight="regular" />
                  )}
                  {copied ? t.contact.copied : t.contact.copy}
                </button>
                <span aria-live="polite" className="sr-only">
                  {copied ? t.contact.copied : ""}
                </span>
              </div>

              <div className="mt-10 grid gap-x-10 gap-y-1 sm:grid-cols-2">
                <a
                  href={t.contact.github}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex min-h-11 items-center justify-between border-b border-surface-border py-3 text-sm text-text-secondary transition-colors hover:text-accent"
                >
                  GitHub
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    weight="regular"
                  />
                </a>
                <a
                  href={t.contact.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex min-h-11 items-center justify-between border-b border-surface-border py-3 text-sm text-text-secondary transition-colors hover:text-accent"
                >
                  LinkedIn
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    weight="regular"
                  />
                </a>
                <a
                  href={t.contact.cvEs}
                  download
                  aria-label={`CV ES — ${cvAria.es}`}
                  className="group flex min-h-11 items-center justify-between border-b border-surface-border py-3 text-sm text-text-secondary transition-colors hover:text-accent"
                >
                  CV ES
                  <DownloadSimple
                    className="h-4 w-4 transition-transform group-hover:translate-y-0.5"
                    weight="regular"
                  />
                </a>
                <a
                  href={t.contact.cvEn}
                  download
                  aria-label={`CV EN — ${cvAria.en}`}
                  className="group flex min-h-11 items-center justify-between border-b border-surface-border py-3 text-sm text-text-secondary transition-colors hover:text-accent"
                >
                  CV EN
                  <DownloadSimple
                    className="h-4 w-4 transition-transform group-hover:translate-y-0.5"
                    weight="regular"
                  />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
