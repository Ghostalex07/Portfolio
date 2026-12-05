import { ArrowUpRight } from "@phosphor-icons/react";
import reposJson from "../data/repos.json";
import { useLanguage } from "../i18n/useLanguage";
import { resolveRepo, type ReposFile } from "../lib/repos";
import { ProjectDiagram } from "./ProjectDiagram";
import { Reveal } from "./ui/Reveal";
import { SectionLabel } from "./ui/SectionLabel";

const repos = reposJson as ReposFile;

export function Projects() {
  const { t } = useLanguage();

  return (
    <section id="projects" className="section border-t border-surface-border">
      <div className="container-page">
        <SectionLabel>{t.projects.label}</SectionLabel>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {t.projects.items.map((project, index) => {
            const repo = resolveRepo(repos.repos, project.id);

            return (
              <Reveal
                key={project.id}
                className="proj-card group flex flex-col"
                data-repo={project.id}
                style={{ transitionDelay: `${index * 60}ms` }}
              >
                <div className="proj-media">
                  <ProjectDiagram kind={project.diagram} />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-mono text-lg font-medium tracking-tight text-text-primary">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                    {project.description}
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-2" aria-label={project.title}>
                    {project.tags.map((tag) => (
                      <li key={tag} className="chip">
                        {tag}
                      </li>
                    ))}
                  </ul>

                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noreferrer"
                    data-repo-link
                    className="mt-auto inline-flex min-h-11 items-center gap-1.5 pt-5 text-sm font-medium text-accent transition-colors hover:text-accent-soft"
                  >
                    {t.projects.repoLabel}
                    <ArrowUpRight
                      size={15}
                      weight="bold"
                      aria-hidden="true"
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                    <span className="sr-only">({project.title})</span>
                  </a>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
