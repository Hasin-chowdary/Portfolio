import { projects } from "@/data/projects";
import { ProjectCard } from "../project/ProjectCard";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import type { SectionShell } from "./types";

export function Projects({ shell }: { shell: SectionShell }) {
  const [flagship, ...rest] = projects;
  return (
    <section id={shell.id} className={`band border-t border-line ${shell.tinted ? "bg-ink-950/40" : ""}`}>
      <div className="container-page">
        <Reveal>
          <SectionHeading kicker={shell.kicker} title={shell.title} lede={shell.lede} />
        </Reveal>
        {flagship && (
          <Reveal>
            <ProjectCard project={flagship} featured />
          </Reveal>
        )}
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {rest.map((p, i) => (
            <Reveal key={p.slug} delay={i * 100}>
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
