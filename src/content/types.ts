export type Language = "es" | "en";
export type ProjectId = "cpu8" | "phishing-domain-detection" | "YouMuDow";
export type DiagramKind = "cpu8" | "phishing" | "youmudow";

export interface NavItem {
  href: string;
  label: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  start: string;
  end: string;
  current?: boolean;
  bullets: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  items: string[];
}

export interface Certification {
  name: string;
  issuer: string;
  year: string;
  featured?: boolean;
}

export interface ProjectCopy {
  id: ProjectId;
  title: string;
  description: string;
  tags: string[];
  diagram: DiagramKind;
}

export interface Content {
  meta: {
    title: string;
    description: string;
    ogLocale: string;
  };
  nav: NavItem[];
  hero: {
    firstName: string;
    lastName: string;
    role: string;
    intro: string;
    primaryCta: string;
    secondaryCta: string;
  };
  about: {
    label: string;
    paragraphs: [string, string];
    outside: string;
  };
  experience: {
    label: string;
    items: ExperienceItem[];
  };
  skills: {
    label: string;
    groups: SkillGroup[];
  };
  projects: {
    label: string;
    items: ProjectCopy[];
    repoLabel: string;
  };
  certifications: {
    label: string;
    featured: Certification[];
    rest: Certification[];
  };
  contact: {
    label: string;
    heading: string;
    location: string;
    email: string;
    copy: string;
    copied: string;
    github: string;
    linkedin: string;
    cvEs: string;
    cvEn: string;
  };
  error: {
    title: string;
    body: string;
    reload: string;
    report: string;
  };
  footer: {
    copyright: string;
    sourceLabel: string;
    sourceUrl: string;
    backToTop: string;
    cvNote: string;
  };
}
