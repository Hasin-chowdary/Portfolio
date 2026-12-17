import type { LucideIcon } from "lucide-react";
import { BrainCircuit, Cloud, Code2, Cpu, Database, Globe, Layers, MessageSquareText, Wrench } from "lucide-react";
import type { SkillsData } from "@/lib/siteTypes";
import type { SectionShell } from "./types";

export const skillIcons: Record<string, LucideIcon> = {
  BrainCircuit,
  Cloud,
  Code2,
  Cpu,
  Database,
  Globe,
  Layers,
  MessageSquareText,
  Wrench,
};
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";

export function Skills({ shell, data }: { shell: SectionShell; data: SkillsData }) {
  const skills = (data.groups ?? []).filter((g) => !g.hidden && (g.title || g.items?.length));
  return (
    <section id={shell.id} className={`band border-t border-line ${shell.tinted ? "bg-ink-950/40" : ""}`}>
      <div className="container-page">
        <Reveal>
          <SectionHeading kicker={shell.kicker} title={shell.title} lede={shell.lede} />
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((group, i) => {
            const Icon = skillIcons[group.icon] ?? Code2;
            const items = group.items ?? [];
            return (
              <Reveal key={i} delay={(i % 4) * 60} className={group.wide ? "lg:col-span-2" : ""}>
                <div className="panel group h-full p-5 transition-colors duration-300 hover:border-sky/35 hover:bg-ink-850">
                  <div className="mb-4 flex items-center gap-3">
                    <span className="grid size-9 place-items-center rounded-lg bg-sky/10 text-sky transition-colors group-hover:bg-sky/20">
                      <Icon className="size-[18px]" aria-hidden="true" />
                    </span>
                    <h3 className="text-[16px] font-medium">{group.title}</h3>
                  </div>
                  {items.length > 0 && (
                    <ul className="flex flex-wrap gap-2">
                      {items.map((s) => (
                        <li key={s} className="chip">
                          {s}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
