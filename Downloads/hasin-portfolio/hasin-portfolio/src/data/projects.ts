import { withSrcSet } from "@/lib/imageVariants";
import { allSections } from "./site";
import type { RawProject } from "@/lib/siteTypes";

/*
 * Projects come from the Projects section of src/content/site.json, edited
 * from the private /admin page. An empty GitHub or demo link hides that button.
 */

export type ThumbnailKind = "traffic" | "classification" | "schedule";

export type Metric = { value: string; label: string; group?: string };

export type Project = {
  category?: string;
  caseStudy?: { heading: string; body: string; image?: string; imageAlt?: string }[];
  videoUrl?: string;
  architecture?: { heading?: string; lede?: string; flow: string[]; groups: { title: string; items: string[] }[] };
  techGroups?: { name: string; items: string[] }[];
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  thumbnail: ThumbnailKind;
  metrics: Metric[];
  details: string[];
  pipeline?: { step: string; note: string }[];
  tech: string[];
  /**
   * github / demo: a URL, null (shows a "soon" placeholder) or false (hidden).
   * notebooks: extra links such as Google Colab notebooks.
   * Never put a made-up URL here.
   */
  links: {
    github: string | null | false;
    demo: string | null | false;
    notebooks?: { label: string; url: string }[];
  };
  /** Short note shown next to the links, e.g. why there is no fixed demo URL. */
  linkNote?: string;
  /**
   * Real screenshots (files in /public/projects). The first one becomes the card cover.
   * Projects without screenshots fall back to a drawn, labelled illustration.
   */
  screenshots?: { src: string; alt: string; caption: string; srcSet?: string }[];
  featured?: boolean;
};

function cleanArchitecture(a: RawProject["architecture"]): Project["architecture"] {
  if (!a) return undefined;
  const flow = (a.flow ?? []).filter((s) => s.trim());
  const groups = (a.groups ?? [])
    .map((g) => ({ title: g.title?.trim() ?? "", items: (g.items ?? []).filter((s) => s.trim()) }))
    .filter((g) => g.title || g.items.length);
  if (!flow.length && !groups.length) return undefined;
  return { heading: a.heading?.trim() || undefined, lede: a.lede?.trim() || undefined, flow, groups };
}

const thumbnails: ThumbnailKind[] = ["traffic", "classification", "schedule"];

const source = allSections.find((x) => x.type === "projects");
const rawProjects: RawProject[] = source && source.type === "projects" && Array.isArray(source.data.items) ? source.data.items : [];

export const projects: Project[] = rawProjects
  .filter((p) => p.slug && p.title && !p.hidden)
  .map((p) => ({
  ...p,
  metrics: p.metrics ?? [],
  details: p.details ?? [],
  tech: p.tech ?? [],
  thumbnail: thumbnails.includes(p.thumbnail as ThumbnailKind) ? (p.thumbnail as ThumbnailKind) : "classification",
  pipeline: p.pipeline?.length ? p.pipeline : undefined,
  linkNote: p.linkNote || undefined,
  screenshots: p.screenshots?.filter((s) => s.src).length ? p.screenshots.filter((s) => s.src).map(withSrcSet) : undefined,
  category: p.category?.trim() || undefined,
  caseStudy: (p.caseStudy ?? []).filter((c) => c.heading?.trim() || c.body?.trim()),
  videoUrl: p.videoUrl?.trim() || undefined,
  architecture: cleanArchitecture(p.architecture),
  techGroups: (p.techGroups ?? [])
    .map((g) => ({ name: g.name?.trim() ?? "", items: (g.items ?? []).filter((t) => t.trim()) }))
    .filter((g) => g.name && g.items.length),
  links: {
    github: p.links?.github || false,
    demo: p.links?.demo || false,
    notebooks: p.links?.notebooks?.length ? p.links.notebooks : undefined,
  },
}));

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
