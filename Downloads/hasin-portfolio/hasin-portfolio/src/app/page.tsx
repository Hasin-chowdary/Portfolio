import type { ReactNode } from "react";
import { SiteNavbar } from "@/components/SiteNavbar";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Achievements } from "@/components/sections/Achievements";
import { CertificationsBlock, EducationBlock, SideBySide } from "@/components/sections/EducationCertifications";
import { Contact } from "@/components/sections/Contact";
import { Custom } from "@/components/sections/Custom";
import type { SectionShell } from "@/components/sections/types";
import { sections } from "@/data/site";
import { PageExtras, SkipLink } from "@/components/SiteChrome";
import { homeJsonLd, jsonLdHtml } from "@/lib/structuredData";
import type { Section } from "@/lib/siteTypes";

const shellOf = (s: Section, tinted: boolean): SectionShell => ({
  id: s.id,
  kicker: s.kicker ?? "",
  title: s.title ?? "",
  lede: s.lede ?? "",
  tinted,
});

/** Lays the sections out in the order chosen in the editor. */
function renderSections(): ReactNode[] {
  const out: ReactNode[] = [];
  const projectsSection = sections.find((s) => s.type === "projects");
  let band = 0; // alternates the background of each band below the hero

  for (let i = 0; i < sections.length; i++) {
    const s = sections[i];
    if (s.type === "hero") {
      out.push(<Hero key={s.id} id={s.id} data={s.data} projectsAnchor={projectsSection ? `#${projectsSection.id}` : null} />);
      continue;
    }
    const tinted = band++ % 2 === 1;
    const shell = shellOf(s, tinted);
    switch (s.type) {
      case "about":
        out.push(<About key={s.id} shell={shell} data={s.data} />);
        break;
      case "skills":
        out.push(<Skills key={s.id} shell={shell} data={s.data} />);
        break;
      case "projects":
        out.push(<Projects key={s.id} shell={shell} />);
        break;
      case "achievements":
        out.push(<Achievements key={s.id} shell={shell} data={s.data} />);
        break;
      case "contact":
        out.push(<Contact key={s.id} shell={shell} data={s.data} />);
        break;
      case "custom":
        out.push(<Custom key={s.id} shell={shell} data={s.data} />);
        break;
      case "certifications":
      case "education": {
        // Certifications and education sitting next to each other share one band, side by side.
        const next = sections[i + 1];
        const block = (x: Section) =>
          x.type === "certifications" ? (
            <CertificationsBlock key={x.id} shell={shellOf(x, tinted)} data={x.data} />
          ) : x.type === "education" ? (
            <EducationBlock key={x.id} shell={shellOf(x, tinted)} data={x.data} />
          ) : null;
        const pairs = next && next.type !== s.type && (next.type === "certifications" || next.type === "education");
        out.push(
          <SideBySide key={s.id} tinted={tinted} pair={!!pairs}>
            {block(s)}
            {pairs && block(next)}
          </SideBySide>,
        );
        if (pairs) i++;
        break;
      }
    }
  }
  return out;
}

export default function Home() {
  return (
    <>
      <SkipLink />
      <SiteNavbar />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        {renderSections()}
      </main>
      <Footer />
      <PageExtras />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(homeJsonLd())} />
    </>
  );
}
