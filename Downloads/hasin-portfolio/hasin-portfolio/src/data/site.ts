import raw from "@/content/site.json";
import type { Section, SiteContent, SiteSettings } from "@/lib/siteTypes";

/*
 * All site content lives in src/content/site.json, edited from the private
 * /admin page. This module reads it once at build time and fills in safe
 * defaults, so a missing or empty field never breaks the build.
 */

const site = raw as unknown as SiteContent;

const s = (v: unknown) => (typeof v === "string" ? v : "");

export const settings: SiteSettings = {
  name: s(site.settings?.name),
  initials: s(site.settings?.initials),
  role: s(site.settings?.role),
  location: s(site.settings?.location),
  email: s(site.settings?.email),
  formEndpoint: s(site.settings?.formEndpoint),
  links: {
    github: s(site.settings?.links?.github),
    linkedin: s(site.settings?.links?.linkedin),
    codechef: s(site.settings?.links?.codechef),
  },
  resume: s(site.settings?.resume),
  resumeButtonLabel: s(site.settings?.resumeButtonLabel) || "Resume",
  seoTitle: s(site.settings?.seoTitle),
  seoDescription: s(site.settings?.seoDescription),
  googleSiteVerification: s(site.settings?.googleSiteVerification).trim(),
  ga4Id: /^G-[A-Z0-9]+$/i.test(s(site.settings?.ga4Id).trim()) ? s(site.settings?.ga4Id).trim() : "",
};

/** The public address of the site, used for canonical links, the sitemap and social cards. */
export const SITE_URL = "https://hasin-portfolioo.netlify.app";

/** Every section, in page order, including hidden ones. */
export const allSections: Section[] = Array.isArray(site.sections) ? site.sections : [];

/** Sections shown on the home page, in order. */
export const sections: Section[] = allSections.filter((x) => x.enabled !== false);

/** Menu links: every visible section that has a menu label. */
export const navItems = sections
  .filter((x) => x.type !== "hero" && s(x.navLabel).trim())
  .map((x) => ({ href: `#${x.id}`, label: x.navLabel }));
