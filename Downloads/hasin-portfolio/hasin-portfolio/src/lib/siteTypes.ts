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
  groups: { title: string; icon: string; wide: boolean; items: string[] }[];
};

export type RawProject = {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  thumbnail: string;
  featured: boolean;
  metrics: { value: string; label: string }[];
  details: string[];
  pipeline: { step: string; note: string }[];
  tech: string[];
  links: { github: string; demo: string; notebooks: { label: string; url: string }[] };
  linkNote: string;
  screenshots: { src: string; alt: string; caption: string }[];
};

export type ProjectsData = { items: RawProject[] };

export type AchievementsData = {
  items: { title: string; body: string; kind: string; photos: Photo[]; linkKey: string }[];
};

export type CertificationsData = {
  items: { name: string; issuer: string; date: string; proof: Photo[]; verifyUrl: string }[];
};

export type EducationData = {
  items: { school: string; program: string; period: string; location: string; score: string; current: boolean }[];
};

export type ContactData = { showForm: boolean; linkedinDisplayName: string; resumeRowText: string };

export type CustomData = {
  items: { title: string; subtitle: string; body: string; image: string; linkUrl: string; linkLabel: string }[];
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
