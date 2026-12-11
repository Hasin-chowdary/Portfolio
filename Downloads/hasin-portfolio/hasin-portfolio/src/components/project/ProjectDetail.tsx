import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, PlayCircle } from "lucide-react";
import { projects, type Project } from "@/data/projects";
import { ProjectThumbnail } from "../thumbnails/ProjectThumbnail";
import { TagList } from "../ui/Tag";
import { ProjectLinks } from "./ProjectCard";
import { LinkButton } from "../ui/LinkButton";

export function ProjectDetail({ project }: { project: Project }) {
  const idx = projects.findIndex((p) => p.slug === project.slug);
  const next = projects.length > 1 ? projects[(idx + 1) % projects.length] : null;
  const shots = project.screenshots ?? [];
  const [cover, ...moreShots] = shots;
  const built = project.details.filter((d) => d.trim());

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
            {project.videoUrl && (
              <LinkButton href={project.videoUrl} external size="md" icon={<PlayCircle className="size-4" aria-hidden="true" />}>
                Watch walkthrough
              </LinkButton>
            )}
          </div>
          {project.linkNote && <p className="mt-3 text-sm text-fog">{project.linkNote}</p>}
        </header>

        {project.caseStudy && project.caseStudy.length > 0 && (
          <div className="mt-12 space-y-12">
            {project.caseStudy.map((c, i) => (
              <section key={i} aria-labelledby={`case-${i}`} className={c.image ? "grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12" : "max-w-3xl"}>
                <div>
                  <h2 id={`case-${i}`} className="text-2xl font-light">
                    {c.heading}
                  </h2>
                  <CaseBody text={c.body} />
                </div>
                {c.image && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={c.image} alt={c.imageAlt || ""} loading="lazy" decoding="async" className="w-full rounded-2xl border border-line bg-ink-950" />
                )}
              </section>
            ))}
          </div>
        )}

        {cover ? (
          <figure className="mt-12">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={cover.src}
              srcSet={cover.srcSet}
              sizes="(min-width: 1280px) 1216px, 100vw"
              alt={cover.alt || cover.caption}
              width={1600}
              height={900}
              fetchPriority="high"
              className="aspect-[16/9] w-full rounded-2xl border border-line bg-ink-950 object-cover"
            />
            {cover.caption && <figcaption className="mt-3 text-[13px] text-fog">{cover.caption}</figcaption>}
          </figure>
        ) : (
          <>
            <ProjectThumbnail
              kind={project.thumbnail}
              id={`detail-${project.slug}`}
              animated
              className="mt-12 aspect-[16/9] rounded-2xl border border-line sm:aspect-[21/9]"
            />
            <p className="mt-3 text-[13px] text-fog">Illustrative visual. Project screenshots will be added here.</p>
          </>
        )}

        {project.metrics.length > 0 && (
        <dl className={`mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line grid-cols-2 ${project.metrics.length > 3 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
          {project.metrics.map((m) => (
            <div key={m.label} className="flex flex-col-reverse bg-ink-850 p-5 sm:p-6">
              <dt className="mt-1 text-sm text-fog">{m.label}</dt>
              <dd className="text-[clamp(1.5rem,3vw,2.2rem)] font-light whitespace-nowrap text-white">{m.value}</dd>
            </div>
          ))}
        </dl>
        )}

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
          {built.length > 0 && (
          <section aria-labelledby="built">
            <h2 id="built" className="text-2xl font-light">What I built</h2>
            <ul className="mt-6 space-y-4">
              {built.map((d) => (
                <li key={d} className="flex gap-3 text-[16.5px] leading-relaxed text-mist">
                  <Check className="mt-1 size-4 shrink-0 text-sky" aria-hidden="true" />
                  {d}
                </li>
              ))}
            </ul>
          </section>
          )}
          <aside aria-labelledby="stack" className={built.length > 0 ? "" : "lg:col-span-2"}>
            <div className="panel p-6">
              <h2 id="stack" className="text-lg font-medium">Tech stack</h2>
              <TagList items={project.tech} className="mt-4" />
            </div>
          </aside>
        </div>

        {moreShots.length > 0 && (
          <section className="mt-16" aria-labelledby="screens">
            <h2 id="screens" className="text-2xl font-light">Screenshots</h2>
            <ul className="mt-6 grid gap-6 md:grid-cols-2">
              {moreShots.map((s) => (
                <li key={s.src}>
                  <figure>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={s.src}
                      srcSet={s.srcSet}
                      sizes="(min-width: 640px) 50vw, 100vw"
                      alt={s.alt || s.caption}
                      width={1600}
                      height={900}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[16/9] w-full rounded-xl border border-line bg-ink-950 object-cover"
                    />
                    {s.caption && <figcaption className="mt-2 text-[13.5px] leading-snug text-fog">{s.caption}</figcaption>}
                  </figure>
                </li>
              ))}
            </ul>
          </section>
        )}

        {next && (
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
        )}
      </div>
    </article>
  );
}

/**
 * Case-study text from the editor. A blank line starts a new paragraph, and lines that start with
 * "- " become a bullet list. In a bullet, words before the first colon are shown in bold.
 */
function CaseBody({ text }: { text: string }) {
  const blocks = text.split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean);
  return (
    <div className="mt-4 space-y-4 text-[16.5px] leading-relaxed text-mist">
      {blocks.map((b, i) => {
        const lines = b.split("\n");
        if (lines.every((l) => /^\s*[-•]\s+/.test(l))) {
          return (
            <ul key={i} className="space-y-2.5">
              {lines.map((l, j) => {
                const item = l.replace(/^\s*[-•]\s+/, "");
                const m = item.match(/^([^:]{2,48}):\s+(.+)$/);
                return (
                  <li key={j} className="flex gap-3">
                    <Check className="mt-1.5 size-4 shrink-0 text-sky" aria-hidden="true" />
                    <span>
                      {m ? (
                        <>
                          <strong className="font-medium text-white">{m[1]}:</strong> {m[2]}
                        </>
                      ) : (
                        item
                      )}
                    </span>
                  </li>
                );
              })}
            </ul>
          );
        }
        return (
          <p key={i} className="whitespace-pre-line">
            {b}
          </p>
        );
      })}
    </div>
  );
}
