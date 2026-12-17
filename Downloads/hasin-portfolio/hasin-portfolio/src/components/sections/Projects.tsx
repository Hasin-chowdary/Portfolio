import { projects } from "@/data/projects";
import { ProjectCard } from "../project/ProjectCard";
import { ProjectFilter } from "../project/ProjectFilter";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import type { SectionShell } from "./types";

export function Projects({ shell }: { shell: SectionShell }) {
  const [flagship, ...rest] = projects;
  const categories = [...new Set(projects.map((p) => p.category).filter((c): c is string => !!c))];
  const cat = (c?: string) => c ?? "Other";
  return (
    <section id={shell.id} className={`band border-t border-line ${shell.tinted ? "bg-ink-950/40" : ""}`}>
      <div className="container-page">
        <Reveal>
          <SectionHeading kicker={shell.kicker} title={shell.title} lede={shell.lede} />
        </Reveal>
        {categories.length > 1 && <ProjectFilter sectionId={shell.id} categories={projects.some((p) => !p.category) ? [...categories, "Other"] : categories} />}
        {flagship && (
          <div data-category={cat(flagship.category)}>
            <Reveal>
              <ProjectCard project={flagship} featured />
            </Reveal>
          </div>
        )}
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {rest.map((p, i) => {
            // A last card with no neighbour fills the row, lined up with the flagship card above.
            const wide = i === rest.length - 1 && i % 2 === 0;
            return (
            <div key={p.slug} data-category={cat(p.category)} className={wide ? "md:col-span-2" : undefined}>
              <Reveal delay={i * 100} className="h-full">
                <ProjectCard project={p} wide={wide} />
              </Reveal>
            </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
