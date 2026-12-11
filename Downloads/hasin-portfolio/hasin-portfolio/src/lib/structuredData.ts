import { allSections, settings, SITE_URL } from "@/data/site";
import type { Project } from "@/data/projects";

const links = [settings.links.github, settings.links.linkedin, settings.links.codechef].filter(Boolean);

function person() {
  const edu = allSections.find((s) => s.type === "education");
  const school = edu?.type === "education" ? edu.data.items.find((e) => e.current && !e.hidden) ?? edu.data.items[0] : undefined;
  const about = allSections.find((s) => s.type === "about");
  return {
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: settings.name,
    url: SITE_URL,
    jobTitle: settings.role || undefined,
    description: settings.seoDescription || undefined,
    address: settings.location ? { "@type": "PostalAddress", addressLocality: settings.location } : undefined,
    alumniOf: school ? { "@type": "CollegeOrUniversity", name: school.school } : undefined,
    knowsAbout: about?.type === "about" ? about.data.focus.filter(Boolean) : undefined,
    sameAs: links.length ? links : undefined,
  };
}

/** Schema.org data for the home page: the person and the website. */
export function homeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      person(),
      { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: SITE_URL, name: settings.seoTitle || settings.name, publisher: { "@id": `${SITE_URL}/#person` } },
      { "@type": "ProfilePage", url: SITE_URL, mainEntity: { "@id": `${SITE_URL}/#person` } },
    ],
  };
}

/** Schema.org data for one project page. */
export function projectJsonLd(p: Project) {
  const url = `${SITE_URL}/projects/${p.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": p.links.github ? "SoftwareSourceCode" : "CreativeWork",
    name: p.title,
    description: p.description,
    url,
    image: p.screenshots?.[0] ? `${SITE_URL}${p.screenshots[0].src}` : undefined,
    keywords: p.tech.join(", "),
    codeRepository: p.links.github || undefined,
    author: { "@type": "Person", name: settings.name, url: SITE_URL },
  };
}

/** Renders JSON-LD safely inside a script tag. */
export const jsonLdHtml = (data: unknown) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });
