import { ArrowUpRight, TrendingUp, Trophy } from "lucide-react";
import { achievements } from "@/data/content";
import { profile } from "@/data/profile";
import { PhotoGallery } from "../PhotoGallery";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";

export function Achievements() {
  return (
    <section id="achievements" className="band border-t border-line bg-ink-950/40">
      <div className="container-page">
        <Reveal>
          <SectionHeading kicker="Achievements" title="Recognition and competitive programming" />
        </Reveal>
        <div className="grid gap-5 md:grid-cols-2">
          {achievements.map((a, i) => {
            const Icon = a.kind === "trophy" ? Trophy : TrendingUp;
            const link = "linkKey" in a && a.linkKey ? profile.links[a.linkKey] : null;
            return (
              <Reveal key={a.title} delay={i * 100}>
                <div className="panel flex h-full gap-5 p-6 sm:p-7">
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-signal/10 text-signal">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-xl font-medium">{a.title}</h3>
                    <p className="mt-2 text-fog">{a.body}</p>
                    {"photos" in a && a.photos && <PhotoGallery photos={a.photos} title={a.title} />}
                    {link && (
                      <a
                        href={link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-sky hover:text-white"
                      >
                        View profile <ArrowUpRight className="size-4" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
