import { Briefcase, GraduationCap, Info, MapPin, Sparkles } from "lucide-react";
import type { AboutData } from "@/lib/siteTypes";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import type { SectionShell } from "./types";

const factIcons = { study: GraduationCap, location: MapPin, work: Briefcase, other: Info } as const;

export function About({ shell, data }: { shell: SectionShell; data: AboutData }) {
  const paragraphs = (data.paragraphs ?? []).filter((p) => p.trim());
  const facts = (data.facts ?? []).filter((f) => f.label || f.value);
  const focus = (data.focus ?? []).filter((f) => f.trim());
  const hasPanel = facts.length > 0 || focus.length > 0;
  return (
    <section id={shell.id} className={`band border-t border-line ${shell.tinted ? "bg-ink-950/40" : ""}`}>
      <div className={`container-page grid gap-12 ${hasPanel ? "lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-20" : ""}`}>
        <Reveal>
          <SectionHeading kicker={shell.kicker} title={shell.title} lede={shell.lede} />
          <div className="space-y-5 text-[17px] leading-relaxed text-mist">
            {paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </Reveal>

        {hasPanel && (
          <Reveal delay={120} className="lg:pt-24">
            <div className="panel p-6 sm:p-7">
              <dl className="space-y-5">
                {facts.map((f, i) => {
                  const Icon = factIcons[f.icon as keyof typeof factIcons] ?? Info;
                  return (
                    <div key={i} className="flex gap-4">
                      <Icon className="mt-0.5 size-5 shrink-0 text-sky" aria-hidden="true" />
                      <div>
                        <dt className="text-[13px] text-fog">{f.label}</dt>
                        <dd className="text-white">{f.value}</dd>
                      </div>
                    </div>
                  );
                })}
                {focus.length > 0 && (
                  <div className="flex gap-4">
                    <Sparkles className="mt-0.5 size-5 shrink-0 text-sky" aria-hidden="true" />
                    <div>
                      <dt className="text-[13px] text-fog">{data.focusLabel}</dt>
                      <dd className="mt-2 flex flex-wrap gap-2">
                        {focus.map((f) => (
                          <span key={f} className="chip">
                            {f}
                          </span>
                        ))}
                      </dd>
                    </div>
                  </div>
                )}
              </dl>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
