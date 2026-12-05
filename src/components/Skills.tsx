import { useLanguage } from "../i18n/useLanguage";
import { Reveal } from "./ui/Reveal";
import { SectionLabel } from "./ui/SectionLabel";

export function Skills() {
  const { t } = useLanguage();

  return (
    <section id="skills" className="section scroll-mt-24 border-t border-surface-border">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-3">
            <SectionLabel>{t.skills.label}</SectionLabel>
          </Reveal>

          <div className="grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:col-span-8 lg:col-start-5">
            {t.skills.groups.map((group, index) => (
              <Reveal
                key={group.id}
                className="skill-cat"
                data-skill-group={group.id}
                style={{ transitionDelay: `${index * 60}ms` }}
              >
                <h3 className="text-base font-medium text-text-primary">{group.title}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li key={item} className="chip">
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
