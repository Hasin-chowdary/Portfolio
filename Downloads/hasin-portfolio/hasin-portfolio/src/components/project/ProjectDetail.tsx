import Link from "next/link";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { projects, type Project } from "@/data/projects";
import { ProjectThumbnail } from "../thumbnails/ProjectThumbnail";
import { TagList } from "../ui/Tag";
import { ProjectLinks } from "./ProjectCard";

export function ProjectDetail({ project }: { project: Project }) {
  const idx = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(idx + 1) % projects.length];

  return (
    <article className="pt-24 pb-20 sm:pt-28">
      <div className="container-page">
        <Link href="/#projects" className="inline-flex h-11 items-center gap-2 text-sm text-fog transition-colors hover:text-white">
          <ArrowLeft className="size-4" aria-hidden="true" /> All projects
        </Link>

        <header className="mt-6 max-w-3xl animate-fade-up">
          <p className="text-sm font-medium text-sky">{project.tagline}</p>
          <h1 className="mt-3 text-[clamp(2.2rem,5vw,3.6rem)] font-light leading-[1.05] tracking-tight">{project.title}</h1>
          <p className="mt-5 text-[18px] leading-relaxed text-mist">{project.description}</p>
          <div className="mt-8 flex flex-wrap gap-2">
            <ProjectLinks project={project} size="md" />
          </div>
          {project.linkNote && <p className="mt-3 text-sm text-fog">{project.linkNote}</p>}
        </header>

        <ProjectThumbnail
          kind={project.thumbnail}
          id={`detail-${project.slug}`}
          animated
          className="mt-12 aspect-[16/9] rounded-2xl border border-line sm:aspect-[21/9]"
        />
        <p className="mt-3 text-[13px] text-fog">
          {project.screenshots?.length
            ? "Illustrative visual. Use the Screenshots button above to see the real app."
            : "Illustrative visual. Project screenshots will be added here."}
        </p>

        <dl className={`mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line grid-cols-2 ${project.metrics.length > 3 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
          {project.metrics.map((m) => (
            <div key={m.label} className="bg-ink-850 p-5 sm:p-6">
              <dd className="text-[clamp(1.5rem,3vw,2.2rem)] font-light whitespace-nowrap text-white">{m.value}</dd>
              <dt className="mt-1 text-sm text-fog">{m.label}</dt>
            </div>
          ))}
        </dl>

        {project.pipeline && (
          <section className="mt-16" aria-labelledby="pipeline">
            <h2 id="pipeline" className="text-2xl font-light">How it fits together</h2>
            <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
              {project.pipeline.map((s, i) => (
                <li key={s.step} className="panel relative p-5">
                  <div className="flex items-center gap-2">
                    <span className="size-2 rounded-full bg-sky" aria-hidden="true" />
                    <h3 className="font-medium">{s.step}</h3>
                    {i < project.pipeline!.length - 1 && (
                      <ArrowRight className="ml-auto hidden size-4 text-fog lg:block" aria-hidden="true" />
                    )}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-fog">{s.note}</p>
                </li>
              ))}
            </ol>
          </section>
        )}

        <div className="mt-16 grid gap-12 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
          <section aria-labelledby="built">
            <h2 id="built" className="text-2xl font-light">What I built</h2>
            <ul className="mt-6 space-y-4">
              {project.details.map((d) => (
                <li key={d} className="flex gap-3 text-[16.5px] leading-relaxed text-mist">
                  <Check className="mt-1 size-4 shrink-0 text-sky" aria-hidden="true" />
                  {d}
                </li>
              ))}
            </ul>
          </section>
          <aside aria-labelledby="stack">
            <div className="panel p-6">
              <h2 id="stack" className="text-lg font-medium">Tech stack</h2>
              <TagList items={project.tech} className="mt-4" />
            </div>
          </aside>
        </div>

        <Link
          href={`/projects/${next.slug}`}
          className="group mt-20 flex items-center justify-between gap-6 rounded-2xl border border-line p-6 transition-colors hover:border-sky/40 sm:p-8"
        >
          <span>
            <span className="block text-sm text-fog">Next project</span>
            <span className="mt-1 block text-xl text-white">{next.title}</span>
          </span>
          <ArrowRight className="size-5 shrink-0 text-sky transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
