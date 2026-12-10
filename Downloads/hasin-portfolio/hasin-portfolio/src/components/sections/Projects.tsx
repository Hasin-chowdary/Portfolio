import { projects } from "@/data/projects";
import { ProjectCard } from "../project/ProjectCard";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";

export function Projects() {
  const [flagship, ...rest] = projects;
  return (
    <section id="projects" className="band border-t border-line">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            kicker="Featured projects"
            title="End-to-end work, from raw data to a deployed interface"
            lede="Each project lists exactly what was built and measured. Open any card for the full breakdown."
          />
        </Reveal>
        <Reveal>
          <ProjectCard project={flagship} featured />
        </Reveal>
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
