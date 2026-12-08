export type ProjectTier = "flagship" | "secondary";

/** A named cluster of technologies, e.g. Frontend / Backend / Infrastructure. */
export interface TechGroup {
  label: string;
  items: string[];
}

export interface Screenshot {
  /** Resolved URL from a Vite asset import, so it is hashed and cacheable. */
  src: string;
  alt: string;
  caption: string;
}

export interface CaseStudySection {
  heading: string;
  /** One string per paragraph. */
  body: string[];
}

export type ProjectLinkKind = "live" | "source" | "docs";

export interface ProjectLink {
  label: string;
  href: string;
  kind: ProjectLinkKind;
}

export interface Project {
  slug: string;
  tier: ProjectTier;
  name: string;
  /** One line under the title. */
  tagline: string;
  /** Card-length description — two or three sentences at most. */
  summary: string;
  period?: string;
  /** Bare host, shown as the card's address line. */
  domain?: string;
  /** Short chips rendered on cards. Keep to five or fewer. */
  badges: string[];
  /** Full grouped stack, rendered on the case-study page. */
  tech: TechGroup[];
  links: ProjectLink[];
  /** Engineering decisions worth calling out. */
  highlights: string[];
  /** Long-form narrative. Flagship projects only. */
  sections?: CaseStudySection[];
  screenshots?: Screenshot[];
  /** Honest caveat surfaced in a callout, e.g. paused data ingestion. */
  note?: string;
}

export interface Experience {
  organization: string;
  role: string;
  location?: string;
  period: string;
  bullets: string[];
}

export interface Education {
  institution: string;
  credential: string;
  period: string;
  coursework: string[];
}

export interface Certification {
  name: string;
  issuer?: string;
  date: string;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface LeadershipItem {
  title: string;
  period: string;
  detail: string;
}

export interface ContactLink {
  label: string;
  /** Display text — for email this is the address, not the URL. */
  value: string;
  href: string;
}
