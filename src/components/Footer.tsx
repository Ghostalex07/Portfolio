import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Copy, Check } from "@phosphor-icons/react";

const EMAIL = "Alejandro.bj007@gmail.com";

export function Footer() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard unavailable; mailto link below still works
    }
  };

  return (
    <footer className="on-bone relative border-t border-ink/15 bg-bone py-20 text-ink md:py-28">
      <div className="mx-auto w-full max-w-[80rem] px-6 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-[0.3fr_1fr] lg:gap-16">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted">
              07 / Contact
            </p>
          </div>

          <div>
            <h2 className="max-w-[18ch] text-balance text-display font-semibold leading-[0.98] tracking-[-0.045em] text-ink">
              Let's build something <span className="text-accent-ink">resilient.</span>
            </h2>

            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3">
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex min-h-11 items-center font-mono text-sm text-ink underline decoration-ink/25 underline-offset-4 transition-colors hover:decoration-accent-ink md:text-base"
              >
                {EMAIL}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                aria-label={copied ? "Email copied" : "Copy email address"}
                className={`inline-flex h-11 items-center gap-1.5 border px-3 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                  copied
                    ? "border-accent-ink text-accent-ink"
                    : "border-ink/20 text-ink-muted hover:border-accent-ink hover:text-accent-ink"
                }`}
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5" weight="bold" />
                ) : (
                  <Copy className="h-3.5 w-3.5" weight="regular" />
                )}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>

            <div className="mt-12 grid gap-8 border-t border-ink/15 pt-8 sm:grid-cols-3">
              <div>
                <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                  Connect
                </p>
                <div className="flex flex-col gap-2.5">
                  <a
                    href="https://www.linkedin.com/in/alejandroblancojimenez/"
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex min-h-11 items-center gap-1.5 text-sm text-ink transition-colors hover:text-accent-ink"
                  >
                    LinkedIn
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" weight="regular" />
                  </a>
                  <a
                    href="https://github.com/Ghostalex07"
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex min-h-11 items-center gap-1.5 text-sm text-ink transition-colors hover:text-accent-ink"
                  >
                    GitHub
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" weight="regular" />
                  </a>
                  <a
                    href={`mailto:${EMAIL}`}
                    className="group inline-flex min-h-11 items-center gap-1.5 text-sm text-ink transition-colors hover:text-accent-ink"
                  >
                    Email
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" weight="regular" />
                  </a>
                </div>
              </div>

              <div>
                <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                  Based in
                </p>
                <p className="text-sm text-ink">Tres Cantos, Madrid, Spain</p>
                <p className="mt-1 text-xs text-ink-muted">Final year of Computer Engineering</p>
                <p className="mt-1 text-xs text-ink-muted">Spanish native · English B2</p>
              </div>

              <div>
                <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                  Currently
                </p>
                <p className="text-sm text-ink">Software developer at DIGITAL55</p>
              </div>
            </div>

            <div className="mt-12 flex flex-col gap-2 border-t border-ink/15 pt-6 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted sm:flex-row sm:items-center sm:justify-between">
              <span>&copy; {new Date().getFullYear()} Alejandro Blanco</span>
              <span>Built with React &amp; Vite</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
