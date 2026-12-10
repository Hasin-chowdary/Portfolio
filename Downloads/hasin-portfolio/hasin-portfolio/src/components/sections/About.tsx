import { GraduationCap, MapPin, Sparkles } from "lucide-react";
import { about, profile } from "@/data/profile";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";

export function About() {
  return (
    <section id="about" className="band border-t border-line">
      <div className="container-page grid gap-12 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-20">
        <Reveal>
          <SectionHeading kicker="About" title="A data science engineer who ships the whole system" />
          <div className="space-y-5 text-[17px] leading-relaxed text-mist">
            {about.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={120} className="lg:pt-24">
          <div className="panel p-6 sm:p-7">
            <dl className="space-y-5">
              <div className="flex gap-4">
                <GraduationCap className="mt-0.5 size-5 shrink-0 text-sky" aria-hidden="true" />
                <div>
                  <dt className="text-[13px] text-fog">Studying</dt>
                  <dd className="text-white">B V Raju Institute of Technology</dd>
                </div>
              </div>
              <div className="flex gap-4">
                <MapPin className="mt-0.5 size-5 shrink-0 text-sky" aria-hidden="true" />
                <div>
                  <dt className="text-[13px] text-fog">Based in</dt>
                  <dd className="text-white">{profile.location}</dd>
                </div>
              </div>
              <div className="flex gap-4">
                <Sparkles className="mt-0.5 size-5 shrink-0 text-sky" aria-hidden="true" />
                <div>
                  <dt className="text-[13px] text-fog">Focus areas</dt>
                  <dd className="mt-2 flex flex-wrap gap-2">
                    {about.focus.map((f) => (
                      <span key={f} className="chip">
                        {f}
                      </span>
                    ))}
                  </dd>
                </div>
              </div>
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
