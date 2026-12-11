import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteNavbar } from "@/components/SiteNavbar";
import { Footer } from "@/components/Footer";
import { ProjectDetail } from "@/components/project/ProjectDetail";
import { getProject, projects } from "@/data/projects";
import { profile } from "@/data/profile";
import { PageExtras, SkipLink } from "@/components/SiteChrome";
import { jsonLdHtml, projectJsonLd } from "@/lib/structuredData";

export const dynamicParams = false;

// A static site needs at least one project page, so with no projects a placeholder page is built.
const PLACEHOLDER = "none";

export function generateStaticParams() {
  return projects.length ? projects.map((p) => ({ slug: p.slug })) : [{ slug: PLACEHOLDER }];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { robots: { index: false } };
  const image = project.screenshots?.[0]?.src ?? "/og.jpg";
  const title = `${project.title} · ${profile.name}`;
  return {
    title: { absolute: title },
    description: project.description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: { title, description: project.description, type: "article", url: `/projects/${project.slug}`, images: [{ url: image, alt: project.title }] },
    twitter: { card: "summary_large_image", title, description: project.description, images: [image] },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project && slug === PLACEHOLDER) {
    return (
      <>
        <SiteNavbar base="/" />
        <main className="container-page grid min-h-[60vh] place-items-center pt-24 text-center">
          <p className="text-fog">There are no projects to show yet.</p>
        </main>
        <Footer />
      </>
    );
  }
  if (!project) notFound();
  return (
    <>
      <SkipLink />
      <SiteNavbar base="/" />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        <ProjectDetail project={project} />
      </main>
      <Footer />
      <PageExtras />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(projectJsonLd(project))} />
    </>
  );
}
