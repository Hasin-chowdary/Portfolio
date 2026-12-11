import { ArrowUpRight, TrendingUp, Trophy } from "lucide-react";
import type { AchievementsData } from "@/lib/siteTypes";
import type { SectionShell } from "./types";
import { profile } from "@/data/profile";
import { PhotoGallery } from "../PhotoGallery";
import { withSrcSet } from "@/lib/imageVariants";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";

export function Achievements({ shell, data }: { shell: SectionShell; data: AchievementsData }) {
  const achievements = (data.items ?? []).filter((a) => !a.hidden && (a.title || a.body));
  return (
    <section id={shell.id} className={`band border-t border-line ${shell.tinted ? "bg-ink-950/40" : ""}`}>
      <div className="container-page">
        <Reveal>
          <SectionHeading kicker={shell.kicker} title={shell.title} lede={shell.lede} />
        </Reveal>
        <div className="grid gap-5 md:grid-cols-2">
          {achievements.map((a, i) => {
            const Icon = a.kind === "rating" ? TrendingUp : Trophy;
            const key = a.linkKey as "github" | "linkedin" | "codechef";
            const link = key && key in profile.links ? profile.links[key] : null;
            const photos = (a.photos ?? []).filter((p) => p.src).map((p) => withSrcSet({ src: p.src, caption: p.caption, alt: p.alt || p.caption }));
            return (
              <Reveal key={i} delay={i * 100}>
                <div className="panel flex h-full gap-5 p-6 sm:p-7">
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-signal/10 text-signal">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-xl font-medium">{a.title}</h3>
                    <p className="mt-2 text-fog">{a.body}</p>
                    {photos.length > 0 && <PhotoGallery photos={photos} title={a.title} />}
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
