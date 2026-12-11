/**
 * Shape of src/content/site.json, the single file that holds every piece of
 * site content. The public site reads it at build time and the private
 * editor at /admin reads and writes it through GitHub.
 */

export type Photo = { src: string; alt?: string; caption: string };

export type SiteSettings = {
  name: string;
  initials: string;
  role: string;
  location: string;
  email: string;
  formEndpoint: string;
  links: { github: string; linkedin: string; codechef: string };
  resume: string;
  resumeButtonLabel: string;
  seoTitle: string;
  seoDescription: string;
  /** Google Search Console HTML-tag verification code (the content value only). */
  googleSiteVerification?: string;
  /** Google Analytics 4 measurement ID, e.g. G-XXXXXXX. Empty turns analytics off. */
  ga4Id?: string;
};

export type HeroData = {
  availability: string;
  headline: string;
  subtitle: string[];
  primaryButtonLabel: string;
  showGithubButton: boolean;
  showLinkedinButton: boolean;
  showLocation: boolean;
  showFeaturedProject: boolean;
  featuredLabel: string;
  featuredLinkLabel: string;
};

export type AboutData = {
  paragraphs: string[];
  facts: { icon: string; label: string; value: string }[];
  focusLabel: string;
  focus: string[];
};

export type SkillsData = {
  groups: { hidden?: boolean; title: string; icon: string; wide: boolean; items: string[] }[];
};

export type RawProject = {
  /** Hidden projects stay in the editor but never appear on the site. */
  hidden?: boolean;
  /** Used by the filter buttons above the project cards. */
  category?: string;
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  thumbnail: string;
  featured: boolean;
  /** group: optional heading that metrics are gathered under, e.g. "Original study". */
  metrics: { value: string; label: string; group?: string }[];
  details: string[];
  pipeline: { step: string; note: string }[];
  tech: string[];
  links: { github: string; demo: string; notebooks: { label: string; url: string }[] };
  linkNote: string;
  screenshots: { src: string; alt: string; caption: string }[];
  /** Optional write-up blocks on the project page, e.g. Problem, Architecture, Results. */
  caseStudy?: { heading: string; body: string; image?: string; imageAlt?: string }[];
  /** Optional recorded walkthrough (YouTube, Loom, Drive…). */
  videoUrl?: string;
  /** Optional architecture diagram: a main flow of steps plus supporting component groups. */
  architecture?: { heading?: string; lede?: string; flow: string[]; groups: { title: string; items: string[] }[] };
  /** Optional tech stack grouped by area. When empty, the plain tech list is shown. */
  techGroups?: { name: string; items: string[] }[];
};

export type ProjectsData = { items: RawProject[] };

export type AchievementsData = {
  items: { hidden?: boolean; title: string; body: string; kind: string; photos: Photo[]; linkKey: string }[];
};

export type CertificationsData = {
  items: { hidden?: boolean; name: string; issuer: string; date: string; proof: Photo[]; verifyUrl: string }[];
};

export type EducationData = {
  items: { hidden?: boolean; school: string; program: string; period: string; location: string; score: string; current: boolean }[];
};

export type ContactData = { showForm: boolean; linkedinDisplayName: string; resumeRowText: string };

export type CustomData = {
  items: { hidden?: boolean; title: string; subtitle: string; body: string; image: string; linkUrl: string; linkLabel: string }[];
};

type Base<T extends string, D> = {
  id: string;
  type: T;
  enabled: boolean;
  navLabel: string;
  kicker: string;
  title: string;
  lede: string;
  data: D;
};

export type Section =
  | Base<"hero", HeroData>
  | Base<"about", AboutData>
  | Base<"skills", SkillsData>
  | Base<"projects", ProjectsData>
  | Base<"achievements", AchievementsData>
  | Base<"certifications", CertificationsData>
  | Base<"education", EducationData>
  | Base<"contact", ContactData>
  | Base<"custom", CustomData>;

export type SectionType = Section["type"];

export type SiteContent = { settings: SiteSettings; sections: Section[] };
