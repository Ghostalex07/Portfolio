import type { ProjectId } from "../content/types";

export interface RepoData {
  html_url: string;
  language: string | null;
  stargazers_count: number;
  pushed_at: string | null;
}

export interface ReposFile {
  generatedAt: string | null;
  repos: Partial<Record<ProjectId, RepoData>>;
}

/** Datos mínimos para que la UI nunca dependa de que el fetch de build haya funcionado. */
export const REPO_FALLBACK: Record<ProjectId, RepoData> = {
  cpu8: {
    html_url: "https://github.com/Ghostalex07/cpu8",
    language: "Verilog",
    stargazers_count: 0,
    pushed_at: null,
  },
  "phishing-domain-detection": {
    html_url: "https://github.com/Ghostalex07/phishing-domain-detection",
    language: "Python",
    stargazers_count: 0,
    pushed_at: null,
  },
  YouMuDow: {
    html_url: "https://github.com/Ghostalex07/YouMuDow",
    language: "Python",
    stargazers_count: 0,
    pushed_at: null,
  },
};

export function resolveRepo(
  source: Partial<Record<ProjectId, RepoData>> | undefined,
  id: ProjectId,
): RepoData {
  return source?.[id] ?? REPO_FALLBACK[id];
}
