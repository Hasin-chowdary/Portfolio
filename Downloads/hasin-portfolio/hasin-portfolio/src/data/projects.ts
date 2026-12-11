import projectsData from "@/content/projects.json";

/*
 * Project content lives in src/content/projects.json, which you can edit from
 * the private /admin page. An empty GitHub or demo link hides that button.
 */

export type ThumbnailKind = "traffic" | "classification" | "schedule";

export type Metric = { value: string; label: string };

export type Project = {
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
  screenshots?: { src: string; alt: string; caption: string }[];
  featured?: boolean;
};

type RawProject = Omit<Project, "links" | "thumbnail"> & {
  thumbnail: string;
  links: { github?: string; demo?: string; notebooks?: { label: string; url: string }[] };
};

const thumbnails: ThumbnailKind[] = ["traffic", "classification", "schedule"];

export const projects: Project[] = (projectsData.items as RawProject[]).map((p) => ({
  ...p,
  thumbnail: thumbnails.includes(p.thumbnail as ThumbnailKind) ? (p.thumbnail as ThumbnailKind) : "classification",
  pipeline: p.pipeline?.length ? p.pipeline : undefined,
  linkNote: p.linkNote || undefined,
  screenshots: p.screenshots?.length ? p.screenshots : undefined,
  links: {
    github: p.links.github || false,
    demo: p.links.demo || false,
    notebooks: p.links.notebooks?.length ? p.links.notebooks : undefined,
  },
}));

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
