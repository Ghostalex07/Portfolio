import { List, X } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../i18n/useLanguage";
import type { Language } from "../content/types";
import { useScrolled } from "../hooks/useScrolled";

const LANGUAGES: Language[] = ["es", "en"];

export function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const panel = panelRef.current;
    const firstLink = panel?.querySelector<HTMLAnchorElement>("a");
    firstLink?.focus();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }

      if (event.key !== "Tab" || !panel) return;
      const focusables = Array.from(panel.querySelectorAll<HTMLElement>("a[href]"));
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <header
      data-nav
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[height,background-color,border-color] duration-300 ${
        scrolled
          ? "h-[52px] border-surface-border bg-surface/95 backdrop-blur-[6px]"
          : "h-16 border-transparent bg-transparent"
      }`}
    >
      <div className="container-page flex h-full items-center justify-between gap-6">
        <a
          href="#main"
          className="-mx-1 inline-flex min-h-11 items-center px-1 text-sm font-medium tracking-[-0.01em] text-text-primary"
        >
          Alejandro Blanco
        </a>

        <nav aria-label={lang === "es" ? "Principal" : "Primary"} className="hidden items-center gap-6 md:flex">
          {t.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex min-h-11 items-center text-sm text-text-secondary transition-colors hover:text-text-primary"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div
            role="group"
            className="flex items-center rounded-control border border-surface-border p-0.5"
            aria-label={lang === "es" ? "Idioma" : "Language"}
          >
            {LANGUAGES.map((option) => (
              <button
                key={option}
                type="button"
                data-lang={option}
                aria-pressed={lang === option}
                onClick={() => setLang(option)}
                className={`min-h-11 rounded-[6px] px-2 text-xs font-medium transition-colors ${
                  lang === option
                    ? "bg-surface-raised text-text-primary"
                    : "text-text-muted hover:text-text-primary"
                }`}
              >
                {option.toUpperCase()}
              </button>
            ))}
          </div>

          <button
            ref={toggleRef}
            type="button"
            aria-controls="mobile-menu"
            aria-expanded={open}
            aria-label={open ? (lang === "es" ? "Cerrar menú" : "Close menu") : lang === "es" ? "Abrir menú" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-control text-text-primary transition-colors hover:text-accent md:hidden"
          >
            {open ? <X size={20} weight="bold" /> : <List size={20} weight="bold" />}
          </button>
        </div>
      </div>

      {open && (
        <div
          ref={panelRef}
          id="mobile-menu"
          className={`fixed inset-x-0 z-40 border-t border-surface-border bg-surface px-5 pb-8 pt-4 md:hidden ${
            scrolled ? "top-[52px]" : "top-16"
          }`}
        >
          <nav aria-label={lang === "es" ? "Menú móvil" : "Mobile menu"} className="flex flex-col">
            {t.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="inline-flex min-h-12 items-center border-b border-surface-border/70 text-base text-text-secondary transition-colors last:border-b-0 hover:text-text-primary"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
