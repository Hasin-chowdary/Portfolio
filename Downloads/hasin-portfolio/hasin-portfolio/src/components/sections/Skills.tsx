import { skills } from "@/data/content";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";

export function Skills() {
  return (
    <section id="skills" className="band border-t border-line bg-ink-950/40">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            kicker="Technical skills"
            title="Tools I build with"
            lede="Grouped by where they sit in the stack, from modelling to the services and interfaces around it."
          />
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((group, i) => {
            const Icon = group.icon;
            return (
              <Reveal key={group.title} delay={(i % 4) * 60} className={group.wide ? "lg:col-span-2" : ""}>
                <div className="panel group h-full p-5 transition-colors duration-300 hover:border-sky/35 hover:bg-ink-850">
                  <div className="mb-4 flex items-center gap-3">
                    <span className="grid size-9 place-items-center rounded-lg bg-sky/10 text-sky transition-colors group-hover:bg-sky/20">
                      <Icon className="size-[18px]" aria-hidden="true" />
                    </span>
                    <h3 className="text-[16px] font-medium">{group.title}</h3>
                  </div>
                  {group.items.length > 0 && (
                    <ul className="flex flex-wrap gap-2">
                      {group.items.map((s) => (
                        <li key={s} className="chip">
                          {s}
                        </li>
                      ))}
                    </ul>
                  )}
                  {group.subgroups?.map((sg) => (
                    <div key={sg.label} className="mt-4 first:mt-0">
                      <p className="mb-2 text-[14px] text-white/90">{sg.label}</p>
                      <ul className="flex flex-wrap gap-2" aria-label={sg.label}>
                        {sg.items.map((s) => (
                          <li key={s} className="chip">
                            {s}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
