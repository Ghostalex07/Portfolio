import { motion } from "motion/react";
import { ArrowRight } from "@phosphor-icons/react";

const STACK = ["Python", "Java", "Angular", "Playwright", "Docker"];

export function Hero() {
  return (
    <section className="relative flex min-h-[100dvh] items-center overflow-hidden pb-14 pt-28 md:pt-32">
      <div className="mx-auto w-full max-w-[80rem] px-6 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1.35fr)_minmax(17rem,0.65fr)] lg:items-end lg:gap-16">
          <div>
            <p className="hero-kicker flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-text-muted">
              <span className="h-px w-10 bg-accent" aria-hidden="true" />
              01 / Profile
            </p>

            <h1 className="mt-7 text-hero font-semibold leading-[0.9] tracking-[-0.055em]">
              <span className="hero-line block">Alejandro</span>
              <span className="hero-line block">Blanco</span>
            </h1>

            <p className="hero-desc mt-8 max-w-xl text-base leading-relaxed text-text-secondary md:text-lg text-balance">
              I started in IT support. Now I build full-stack software and automate the tests that
              keep it honest — with security as a constraint, not an afterthought.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
              <motion.a
                href="#projects"
                className="hero-cta inline-flex items-center gap-2 rounded-pill bg-accent px-6 py-3 font-mono text-sm font-medium text-surface transition-colors hover:bg-accent-soft active:translate-y-px"
                whileTap={{ scale: 0.98 }}
              >
                Selected work
                <ArrowRight className="h-4 w-4" weight="bold" />
              </motion.a>
              <motion.a
                href="#about"
                className="hero-cta inline-flex min-h-11 items-center gap-2 border-b border-surface-border pb-1 font-mono text-sm text-text-secondary transition-colors hover:border-accent hover:text-accent"
                whileTap={{ scale: 0.98 }}
              >
                More about me
              </motion.a>
            </div>
          </div>

          <aside className="hero-card border-t border-surface-border pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-text-muted">
              Currently
            </p>

            <div className="mt-4 flex items-center gap-2.5 text-sm font-medium text-text-primary">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping bg-accent opacity-40" />
                <span className="relative inline-flex h-2 w-2 bg-accent" />
              </span>
              Software Developer at DIGITAL55
            </div>

            <dl className="mt-6 divide-y divide-surface-border border-y border-surface-border text-sm">
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-text-muted">
                  Focus
                </dt>
                <dd className="text-right font-medium text-text-primary">Software &amp; QA automation</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-text-muted">
                  Study
                </dt>
                <dd className="text-right font-medium text-text-primary">
                  B.Sc. Computer Engineering
                  <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.14em] text-text-muted">
                    UNIE · 2023—2027
                  </span>
                  <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.14em] text-text-muted">
                    Erasmus · AGH 2025—26
                  </span>
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-text-muted">
                  Based in
                </dt>
                <dd className="text-right font-medium text-text-primary">Tres Cantos, Madrid</dd>
              </div>
            </dl>

            <div className="mt-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-text-muted">
                Stack
              </p>
              <p className="mt-2 font-mono text-[11px] leading-relaxed tracking-[0.08em] text-text-secondary">
                {STACK.join(" / ")}
              </p>
            </div>
          </aside>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-3 border-t border-surface-border pt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-text-muted">
          <span>Madrid, ES</span>
          <span>Scroll to explore</span>
        </div>
      </div>
    </section>
  );
}
