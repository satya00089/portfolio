// types/resume.ts

/**
 * Strong, extendable resume type definitions for a portfolio app.
 * - Designed to be friendly for rendering, printing, and JSON storage.
 * - Dates are strings to keep it simple (e.g., "2022", "Jan 2022", "2022-06-01").
 */

/* ---------- Basic building blocks ---------- */

export type DateRange = {
  start?: string; // "2022-06", "Jun 2022", etc.
  end?: string; // "2024-03" or "Present"
  present?: boolean; // shorthand flag if end is "Present"
};

// Use primitive string types for URLs, emails and phones to avoid redundant aliases
export type AvatarItem = string | { url: string; label?: string };

/* ---------- Contact & Personal ---------- */

export type SocialLink = {
  label: string; // e.g. "GitHub", "LinkedIn"
  url: string;
  icon?: string; // optional icon key (e.g., "SiGithub")
  size?: number; // optional icon size
};

export type Contact = {
  email?: string;
  phone?: string;
  location?: string; // e.g. "Remote / New York, USA"
  website?: string;
  socials?: SocialLink[];
};

export type Personal = {
  name: string;
  title?: string; // e.g. "Full Stack Developer"
  headline?: string; // short tagline
  // profile image: single URL or object with optional label, or an array of these
  // Supports either:
  // - a single string URL: "https://.../avatar.jpg"
  // - an object with url and optional label: { url: "...", label: "Portrait" }
  // - an array of the above to render a carousel
  avatar?: AvatarItem | AvatarItem[];
  summary?: string; // 1-3 line summary
  // Optional hero configuration for site hero text
  hero?: {
    summary?: string; // concise hero paragraph
    subtitle?: string; // short subtitle under name
    portraitMask?: { viewBox: string; width: number; height: number; path: string };
  };
  contact?: Contact;
};

/* ---------- Skills, tags ---------- */

export type Skill = {
  id?: string; // optional machine id
  name: string; // "React"
  icon?: string; // optional icon name (e.g., "SiReact")
  level?: number; // 1-10 or %
  years?: number; // years of experience
  category?:
    | "frontend"
    | "backend"
    | "data"
    | "devops"
    | "tooling"
    | "database"
    | "other";
  note?: string; // optional note e.g. "used at work since 2020"
};

export type SkillGroup = {
  title?: string;
  skills: Skill[];
};

/* ---------- Projects & work ---------- */

export type ProjectLink = {
  label: string; // "Live Demo", "GitHub"
  url: string;
  icon?: string; // optional icon name
};

export type CaseStudy = {
  problem: string;
  role: string;
  decisions: { title: string; detail: string }[];
  outcome: string;
  architecture?: { caption: string; steps: { label: string; technology: string; detail: string }[] };
};

export type Project = {
  id?: string;
  title: string;
  short?: string; // concise card description
  description?: string; // longer description, markdown ok
  caseStudy?: CaseStudy; // optional editorial case study, independent of card artwork
  tags?: string[]; // technologies / categories
  image?: string; // preview image path
  imageAlt?: string; // accessible description of the project preview
  previewVideo?: string; // optional silent, user-controlled recording
  previewCaption?: string;
  logo?: string; // optional authentic project logo URL/path
  artwork?: string; // optional Wabi-Sabi background artwork behind the preview
  imageFit?: "cover" | "contain";
  cover?: { file: string; width: number; height: number; wide?: boolean; category: string; caption: string; alt: string; address: string };
  href?: string; // live url (for playground)
  links?: ProjectLink[]; // alternate links
  date?: DateRange | string;
  featured?: boolean;
  isUnderDevelopment?: boolean;
};

export type Role = {
  id?: string;
  title: string; // e.g. "Software Engineer"
  company?: string;
  location?: string;
  date?: DateRange | string;
  summary?: string;
  bullets?: string[]; // responsibilities & achievements
  tech?: string[]; // tech used for this role
  link?: string; // company site
};

export type Education = {
  id?: string;
  degree?: string; // "BSc Computer Science"
  school?: string;
  date?: DateRange | string;
  location?: string;
  summary?: string;
};

/* ---------- Certifications / awards ---------- */

export type Certification = {
  id?: string;
  name: string; // "AWS Certified Developer"
  issuer?: string; // "Amazon"
  date?: DateRange | string;
  url?: string;
  description?: string;
};

/* ---------- Resume root type ---------- */

export type Portfolio = {
  meta?: {
    // optional metadata for print/export
    createdAt?: string;
    updatedAt?: string;
    locale?: string;
    url?: string; // canonical url to portfolio/resume
    pdf?: string; // pre-rendered PDF link if available
  };
  personal: Personal;
  summary?: string; // a single summary paragraph (optional)
  highlights?: string[]; // short bullets like "Open to remote roles" etc.
  skills?: SkillGroup[]; // grouped skills
  experience?: Role[]; // work history
  projectDisplay?: {
    featuredCount?: number; // number of ordered projects shown before “More projects”
    heading?: string;
    intro?: string;
  };
  projects?: Project[]; // portfolio projects
  clientWork?: {
    heading?: string;
    intro?: string;
    projects?: Project[];
  };
  education?: Education[];
  certifications?: Certification[];
  extras?: {
    volunteer?: Role[];
    languages?: { name: string; level?: string }[];
    interests?: string[]; // e.g. "astronomy, photography"
  };
};

export interface Source {
  id: string;
  text: string;
  meta?: Record<string, unknown>;
  score?: number;
}
