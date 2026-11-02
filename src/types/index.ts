/**
 * Shared types for all portfolio content.
 *
 * Convention: any optional field left `undefined`, empty string or empty array
 * is treated as "not confirmed" and is hidden on the public website.
 */

export type Platform = "Android" | "iOS" | "Web";

export interface NavItem {
  label: string;
  href: string;
  /** Section id used for active-state highlighting on the home page. */
  section: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface Profile {
  name: string;
  /** Short form used where space is tight. */
  shortName: string;
  title: string;
  roles: string[];
  location: string;
  /** Developer-supplied. Leave empty to hide. */
  yearsOfExperience: string;
  availability: {
    /** Toggle off to hide every availability indicator. */
    available: boolean;
    label: string;
  };
  hero: {
    heading: string;
    description: string;
  };
  about: {
    paragraphs: string[];
    languages: string[];
    education: string[];
    certifications: string[];
  };
  contact: {
    heading: string;
    description: string;
    email: string;
    /** E.164-style without spaces for the tel: link, e.g. "+917020645347". Leave empty to hide. */
    phone: string;
    /** Human-friendly phone display. */
    phoneDisplay: string;
    linkedin: string;
    github: string;
    upwork: string;
    /** Optional public URL or /path to a résumé PDF inside /public. Leave empty to hide. */
    resumeUrl: string;
  };
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
}

export type CoverVariant = "academic" | "quiz" | "media" | "health" | "map" | "rooms";

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Screenshot {
  /** Path inside /public, e.g. "/images/projects/mudu/01.png". */
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface ProjectStat {
  value: string;
  label: string;
}

export interface ChallengeSolution {
  challenge: string;
  solution: string;
}

export interface Project {
  slug: string;
  name: string;
  /** Used inside the illustrated cover. */
  shortName: string;
  category: string;
  platforms: Platform[];
  /** One or two sentences for the project card. */
  summary: string;
  /** Case study: project overview. */
  overview?: string;
  /** Case study: problem or product purpose. */
  purpose?: string;
  organization?: string;
  publisher?: string;
  /** e.g. "Live on Google Play", "Closed testing". */
  releaseStatus?: string;
  /** Short involvement label for cards, e.g. "Solo · Frontend & backend". */
  involvement?: string;
  /** Developer's confirmed role. Leave empty until confirmed. */
  role?: string;
  /** Developer's confirmed technical contributions only. */
  contributions?: string[];
  /** Product capabilities as described publicly (not a claim of personal work). */
  productFeatures?: string[];
  /** Confirmed technology stack only. */
  stack?: string[];
  /** Developer-supplied figures only. */
  stats?: ProjectStat[];
  /** Only when supplied by the developer. */
  challenges?: ChallengeSolution[];
  /** Public links only. Never add private repositories. */
  links?: ProjectLink[];
  /** Approved screenshots only. */
  screenshots?: Screenshot[];
  /** App icon path inside /public (square). */
  icon?: string;
  cover: CoverVariant;
  /** Set to false to hide the project everywhere. */
  published: boolean;
}

export interface ExperienceEntry {
  company: string;
  title: string;
  /** Display string, e.g. "Jun 2026 – Present". */
  period: string;
  /** e.g. "On-site · Hyderabad". */
  mode?: string;
  responsibilities: string[];
  stack?: string[];
  /** Set to false to hide an incomplete entry. */
  published: boolean;
}

export interface SkillCategory {
  title: string;
  items: string[];
}
