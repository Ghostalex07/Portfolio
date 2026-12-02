import { useEffect, useState } from "react";
import { ArrowUpRight, GithubLogo, Star, GitFork } from "@phosphor-icons/react";
import { useReducedMotion } from "motion/react";
import { useGSAP } from "../hooks/useGSAP";

const GITHUB_USERNAME = "Ghostalex07";
const CACHE_KEY = "gh-repos-cache";
const CACHE_TTL = 60 * 60 * 1000;

interface Repo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  topics: string[];
  fork?: boolean;
  size?: number;
}

interface FeaturedRepo {
  name: string;
  description: string;
  language: string;
  topics: string[];
}

const FEATURED: FeaturedRepo[] = [
  {
    name: "cpu8",
    description:
      "Synthesizable 8-bit von Neumann CPU in Verilog, with assembler, disassembler and Python reference simulator. Verified with testbenches, golden-model regression and differential RTL-vs-model fuzzing; synthesized for iCEstick (iCE40HX1K).",
    language: "Verilog",
    topics: ["verilog", "fpga", "computer-architecture"],
  },
  {
    name: "phishing-domain-detection",
    description:
      "Modular pipeline that detects typosquatting domains from public Certificate Transparency logs. Domain normalization, RapidFuzz edit-distance scoring and connected-components clustering; every suspicion is backed by a base domain and a similarity score.",
    language: "Python",
    topics: ["security", "certificate-transparency", "python"],
  },
  {
    name: "YouMuDow",
    description:
      "Cross-platform music and video downloader built with Python and yt-dlp: desktop GUI, CLI, download queue, embedded metadata, persistent config, cookie auth, pytest suite and GitHub Actions releases.",
    language: "Python",
    topics: ["python", "yt-dlp", "desktop"],
  },
];

const EXCLUDED_NAMES = new Set(["Portfolio", "Ghostalex07", "disgusting", "Web", "pipes-app"]);

const LANG_TONES = {
  accent: "#e8a33d",
  violet: "#b28dc4",
  cyan: "#81a8bb",
  neutral: "#75758a",
} as const;

const LANG_COLORS: Record<string, keyof typeof LANG_TONES> = {
  TypeScript: "cyan",
  JavaScript: "cyan",
  Python: "accent",
  Java: "violet",
  Shell: "violet",
  Verilog: "violet",
};

function langColor(lang: string | null): string {
  if (!lang) return LANG_TONES.neutral;
  return LANG_TONES[LANG_COLORS[lang] ?? "neutral"];
}

function repoDescription(repo: Repo): string {
  if (repo.description && repo.description.trim().length > 0) return repo.description;
  if (Array.isArray(repo.topics) && repo.topics.length > 0) {
    return `Exploring ${repo.topics.slice(0, 2).join(" and ")} in public. Details landing soon.`;
  }
  return "Work in progress. Check the repository for the latest state.";
}

function Skeleton() {
  return (
    <div className="mt-2">
      <p className="border-t border-ink/15 py-4 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
        Loading repositories
      </p>
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="grid gap-3 border-t border-ink/15 py-6 md:grid-cols-[2.5rem_0.9fr_1.4fr_5rem] md:gap-6"
        >
          <div className="h-3 w-6 animate-pulse bg-ink/10" />
          <div className="h-4 w-40 animate-pulse bg-ink/10" />
          <div className="h-3 w-full animate-pulse bg-ink/10" />
          <div className="h-3 w-20 animate-pulse bg-ink/10" />
        </div>
      ))}
    </div>
  );
}

function readCache(): Repo[] | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { ts: number; data: Repo[] };
    if (Date.now() - parsed.ts > CACHE_TTL) return null;
    if (!Array.isArray(parsed.data) || parsed.data.length === 0) return null;
    const valid = parsed.data.filter(
      (r): r is Repo =>
        !!r &&
        typeof r === "object" &&
        typeof r.name === "string" &&
        typeof r.html_url === "string",
    );
    return valid.length > 0 ? valid : null;
  } catch {
    return null;
  }
}

function writeCache(repos: Repo[]) {
  try {
    const slim = repos.map((r) => ({
      id: r.id,
      name: r.name,
      description: r.description,
      html_url: r.html_url,
      stargazers_count: r.stargazers_count,
      forks_count: r.forks_count,
      language: r.language,
      topics: r.topics,
      fork: r.fork,
      size: r.size,
    }));
    localStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data: slim }));
  } catch {
    // storage unavailable (private mode, quota); skip
  }
}

interface Card {
  id: string;
  name: string;
  description: string;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  topics: string[];
  featured: boolean;
}

export function Projects() {
  const [repos, setRepos] = useState<Repo[]>(() => readCache() ?? []);
  const [loading, setLoading] = useState(repos.length === 0);
  const [shouldFetch, setShouldFetch] = useState(false);
  const [fetchError, setFetchError] = useState(false);
  const reduce = useReducedMotion();

  const scope = useGSAP<HTMLElement>((gsap) => {
    if (reduce || loading) return;
    gsap.fromTo(
      ".proj-card",
      { y: 24 },
      {
        y: 0,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: { trigger: scope.current, start: "top 70%" },
      },
    );
  }, [reduce, loading]);

  useEffect(() => {
    if (repos.length > 0) return;
    const el = scope.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          observer.disconnect();
          setShouldFetch(true);
        }
      },
      { rootMargin: "300px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [repos.length]);

  useEffect(() => {
    if (!loading) return;
    const timer = setTimeout(() => setLoading(false), 5000);
    return () => clearTimeout(timer);
  }, [loading]);

  useEffect(() => {
    if (!shouldFetch) return;

    const controller = new AbortController();
    let cancelled = false;

    fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`, {
      signal: controller.signal,
      headers: { Accept: "application/vnd.github+json" },
    })
      .then(async (r) => {
        if (!r.ok) throw new Error(`GitHub API ${r.status}`);
        const data: unknown = await r.json();
        if (!Array.isArray(data)) throw new Error("Unexpected payload shape");
        return data as Repo[];
      })
      .then((data) => {
        if (cancelled) return;
        const filtered = data.filter((r) => r && typeof r === "object" && !r.fork);
        if (filtered.length > 0) {
          setRepos(filtered);
          writeCache(filtered);
        } else {
          setFetchError(true);
        }
      })
      .catch((err: unknown) => {
        if (cancelled || (err instanceof DOMException && err.name === "AbortError")) return;
        setFetchError(true);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [shouldFetch]);

  const byName = new Map<string, Repo>(repos.map((r) => [r.name, r]));
  const featured: Card[] = FEATURED.map((f) => {
    const live = byName.get(f.name);
    return {
      id: `featured-${f.name}`,
      name: f.name,
      description: f.description,
      html_url: live?.html_url ?? `https://github.com/${GITHUB_USERNAME}/${f.name}`,
      stargazers_count: live?.stargazers_count ?? 0,
      forks_count: live?.forks_count ?? 0,
      language: f.language,
      topics: f.topics,
      featured: true,
    };
  });
  const others: Card[] = repos
    .filter((r) => !FEATURED.some((f) => f.name === r.name))
    .filter((r) => !EXCLUDED_NAMES.has(r.name))
    .filter((r) => (r.size ?? 0) > 0 && r.description && r.description.trim().length > 3)
    .slice(0, 6)
    .map((r) => ({
      id: `repo-${r.id}`,
      name: r.name,
      description: repoDescription(r),
      html_url: r.html_url,
      stargazers_count: r.stargazers_count,
      forks_count: r.forks_count,
      language: r.language,
      topics: r.topics ?? [],
      featured: false,
    }));

  return (
    <section
      ref={scope}
      id="projects"
      className="on-bone relative scroll-mt-24 border-t border-ink/15 bg-bone py-20 text-ink md:py-28"
    >
      <div className="mx-auto w-full max-w-[80rem] px-6 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-[0.3fr_1fr] lg:gap-16">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted">
              05 / Selected work
            </p>
            <p className="mt-5 max-w-[22ch] text-sm leading-relaxed text-ink-muted">
              Things I've built, broken, and rebuilt. The live data comes from GitHub.
            </p>
          </div>

          <div>
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-ink/20 pb-6">
              <h2 className="text-display font-semibold leading-[0.98] tracking-[-0.045em] text-ink">
                Selected work
              </h2>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                03 featured / open source
              </p>
            </div>

            {loading ? (
              <Skeleton />
            ) : (
              <div>
                <div>
                  {featured.map((repo, index) => {
                    const color = langColor(repo.language);
                    return (
                      <a
                        key={repo.id}
                        href={repo.html_url}
                        target="_blank"
                        rel="noreferrer"
                        className="proj-card group grid gap-3 border-b border-ink/15 py-6 transition-colors hover:bg-ink/[0.035] md:grid-cols-[2.5rem_0.9fr_1.4fr_5rem] md:items-start md:gap-6 md:py-8"
                      >
                        <span className="font-mono text-[10px] tracking-[0.18em] text-ink-muted">
                          0{index + 1}
                        </span>

                        <div className="min-w-0">
                          <h3 className="text-xl font-semibold tracking-[-0.03em] text-ink transition-colors group-hover:text-accent-ink">
                            {repo.name}
                          </h3>
                          <p className="mt-1.5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                            <span
                              className="h-1.5 w-1.5 shrink-0"
                              style={{ backgroundColor: color }}
                              aria-hidden="true"
                            />
                            {repo.language ?? "—"}
                          </p>
                          {repo.topics.length > 0 && (
                            <p className="mt-3 font-mono text-[10px] leading-relaxed tracking-[0.08em] text-ink-muted">
                              {repo.topics.slice(0, 3).join(" / ")}
                            </p>
                          )}
                        </div>

                        <p className="max-w-[58ch] text-sm leading-relaxed text-ink-muted line-clamp-3 md:text-[15px]">
                          {repo.description}
                        </p>

                        <div className="flex items-center justify-between gap-4 md:flex-col md:items-end">
                          <span className="flex items-center gap-3 font-mono text-[10px] text-ink-muted">
                            <span className="flex items-center gap-1">
                              <Star className="h-3 w-3" weight="regular" /> {repo.stargazers_count}
                            </span>
                            <span className="flex items-center gap-1">
                              <GitFork className="h-3 w-3" weight="regular" /> {repo.forks_count}
                            </span>
                          </span>
                          <ArrowUpRight
                            className="h-4 w-4 text-ink-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-ink"
                            weight="regular"
                          />
                        </div>
                      </a>
                    );
                  })}
                </div>

                <div className="proj-card mt-12 rounded-card bg-ink p-6 text-bone md:p-8">
                  <div className="flex flex-wrap items-end justify-between gap-4 border-b border-bone/15 pb-5">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-bone/50">
                        Archive
                      </p>
                      <h3 className="mt-2 text-2xl font-semibold tracking-[-0.03em]">
                        More from GitHub
                      </h3>
                    </div>
                    <a
                      href={`https://github.com/${GITHUB_USERNAME}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-11 items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-bone/60 transition-colors hover:text-accent"
                    >
                      github.com/{GITHUB_USERNAME}
                      <ArrowUpRight className="h-3.5 w-3.5" weight="regular" />
                    </a>
                  </div>

                  {others.length > 0 ? (
                    <div className="grid gap-x-10 sm:grid-cols-2">
                      {others.map((repo) => (
                        <a
                          key={repo.id}
                          href={repo.html_url}
                          target="_blank"
                          rel="noreferrer"
                          className="group grid grid-cols-[1fr_auto] gap-x-4 border-b border-bone/10 py-4 transition-colors last:border-b-0 sm:[&:nth-last-child(2)]:border-b-0"
                        >
                          <div className="min-w-0">
                            <h4 className="truncate text-sm font-medium text-bone transition-colors group-hover:text-accent">
                              {repo.name}
                            </h4>
                            <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-bone/55">
                              {repo.description}
                            </p>
                          </div>
                          <span className="flex items-center gap-3 self-start font-mono text-[10px] text-bone/45">
                            <span className="flex items-center gap-1">
                              <Star className="h-3 w-3" weight="regular" /> {repo.stargazers_count}
                            </span>
                          </span>
                        </a>
                      ))}
                    </div>
                  ) : (
                    <p className="pt-5 text-sm text-bone/55">
                      The full archive lives on GitHub.
                    </p>
                  )}
                </div>

                {fetchError && (
                  <p className="mt-6 text-sm text-ink-muted">
                    Live GitHub data is unavailable right now, so only the curated projects are
                    shown.{" "}
                    <a
                      href={`https://github.com/${GITHUB_USERNAME}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-11 items-center text-accent-ink underline underline-offset-4 hover:text-ink"
                    >
                      Browse all repos
                    </a>
                  </p>
                )}
              </div>
            )}

            <div className="mt-8 flex items-center gap-3">
              <GithubLogo className="h-4 w-4 text-ink-muted" weight="regular" />
              <a
                href={`https://github.com/${GITHUB_USERNAME}`}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex min-h-11 items-center gap-1 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted transition-colors hover:text-accent-ink"
              >
                github.com/{GITHUB_USERNAME}
                <span className="sr-only">opens in new tab</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
