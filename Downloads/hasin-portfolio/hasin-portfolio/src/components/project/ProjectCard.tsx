import Link from "next/link";
import { ArrowRight, ExternalLink, NotebookPen } from "lucide-react";
import type { Project } from "@/data/projects";
import { ProjectThumbnail } from "../thumbnails/ProjectThumbnail";
import { LinkButton } from "../ui/LinkButton";
import { GitHubIcon } from "../ui/BrandIcons";
import { TagList } from "../ui/Tag";
import { PhotoGallery } from "../PhotoGallery";

export function ProjectLinks({ project, size = "sm" }: { project: Project; size?: "sm" | "md" }) {
  const { github, demo, notebooks = [] } = project.links;
  const shots = project.screenshots ?? [];
  return (
    <>
      {shots.length > 0 && (
        <PhotoGallery photos={shots} title={project.shortTitle} label={`Screenshots (${shots.length})`} compact={size === "sm"} />
      )}
      {github !== false && (
        <LinkButton href={github} external size={size} icon={<GitHubIcon />} placeholderLabel="Repository link coming soon">
          Code
        </LinkButton>
      )}
      {notebooks.map((n) => (
        <LinkButton key={n.url} href={n.url} external size={size} icon={<NotebookPen className="size-4" aria-hidden="true" />}>
          {n.label}
        </LinkButton>
      ))}
      {demo !== false && (
        <LinkButton
          href={demo}
          external
          size={size}
          icon={<ExternalLink className="size-4" aria-hidden="true" />}
          placeholderLabel="Live demo coming soon"
        >
          Live demo
        </LinkButton>
      )}
    </>
  );
}

export function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  const href = `/projects/${project.slug}`;
  const cover = project.screenshots?.[0];

  return (
    <article
      className={`group panel relative flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-sky/40 hover:shadow-[0_30px_80px_-40px_rgba(143,211,255,0.45)] ${
        featured ? "lg:grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]" : ""
      }`}
    >
      <Link href={href} tabIndex={-1} aria-hidden="true" className="block">
        <ProjectThumbnail
          kind={project.thumbnail}
          id={`thumb-${project.slug}`}
          animated={featured}
          image={cover ? { src: cover.src, srcSet: cover.srcSet, alt: "" } : undefined}
          className={featured ? "aspect-[16/11] lg:aspect-auto lg:h-full lg:min-h-[460px]" : "aspect-[16/10]"}
        />
      </Link>

      <div className={`flex flex-1 flex-col ${featured ? "p-6 sm:p-9" : "p-6"}`}>
        {featured && <p className="mb-3 text-[13px] font-medium text-signal">Flagship project</p>}
        <h3 className={featured ? "text-[clamp(1.6rem,2.6vw,2.1rem)] font-light leading-tight" : "text-xl font-medium leading-snug"}>
          <Link href={href} className="transition-colors hover:text-sky">
            {project.title}
          </Link>
        </h3>
        <p className="mt-3 text-[15.5px] leading-relaxed text-fog">{project.description}</p>

        {featured && (
          <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line">
            {project.metrics.map((m) => (
              <div key={m.label} className="flex flex-col-reverse bg-ink-850 p-4">
                <dt className="mt-0.5 text-[13px] text-fog">{m.label}</dt>
                <dd className="text-2xl font-light whitespace-nowrap text-white">{m.value}</dd>
              </div>
            ))}
          </dl>
        )}

        <TagList items={project.tech} className="mt-6" />

        <div className="mt-auto flex flex-wrap items-center gap-2 pt-7">
          <LinkButton href={href} variant="primary" size="sm" trailingIcon={<ArrowRight className="size-4" />}>
            Details
          </LinkButton>
          <ProjectLinks project={project} />
        </div>
        {project.linkNote && <p className="mt-3 text-[13px] text-fog">{project.linkNote}</p>}
      </div>
    </article>
  );
}
