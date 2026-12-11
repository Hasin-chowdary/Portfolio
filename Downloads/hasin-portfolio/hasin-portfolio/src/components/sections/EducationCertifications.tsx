import { ArrowUpRight, BadgeCheck } from "lucide-react";
import { PhotoGallery } from "../PhotoGallery";
import { withSrcSet } from "@/lib/imageVariants";
import type { CertificationsData, EducationData } from "@/lib/siteTypes";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import type { SectionShell } from "./types";

export function CertificationsBlock({ shell, data }: { shell: SectionShell; data: CertificationsData }) {
  const items = (data.items ?? [])
    .filter((c) => c.name && !c.hidden)
    .map((c) => ({
      ...c,
      proof: (c.proof ?? []).filter((p) => p.src).map((p) => withSrcSet({ src: p.src, caption: p.caption, alt: p.alt || `Certificate: ${p.caption}` })),
    }));
  return (
    <div id={shell.id}>
      <Reveal>
        <SectionHeading kicker={shell.kicker} title={shell.title} lede={shell.lede} />
      </Reveal>
      <ul className="panel divide-y divide-line">
        {items.map((c, i) => (
          <Reveal as="li" key={i} delay={i * 60} className="flex gap-4 p-5 sm:p-6">
              <BadgeCheck className="mt-0.5 size-5 shrink-0 text-sky" aria-hidden="true" />
              <div className="min-w-0">
                <p className="font-medium text-white">{c.name}</p>
                <p className="mt-0.5 text-sm text-fog">
                  {c.issuer} · <span className="whitespace-nowrap">{c.date}</span>
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {c.proof.length > 0 && (
                    <PhotoGallery
                      photos={c.proof}
                      title={c.name}
                      compact
                      label={c.proof.length > 1 ? `View certificates (${c.proof.length})` : "View certificate"}
                    />
                  )}
                  {c.verifyUrl && (
                    <a
                      href={c.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-[13px] font-medium text-sky hover:bg-white/5 hover:text-white"
                    >
                      Verify <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
          </Reveal>
        ))}
      </ul>
    </div>
  );
}

export function EducationBlock({ shell, data }: { shell: SectionShell; data: EducationData }) {
  const items = (data.items ?? []).filter((e) => !e.hidden && (e.school || e.program));
  return (
    <div id={shell.id}>
      <Reveal>
        <SectionHeading kicker={shell.kicker} title={shell.title} lede={shell.lede} />
      </Reveal>
      <ol className="relative space-y-4 before:absolute before:top-3 before:bottom-3 before:left-[7px] before:w-px before:bg-line">
        {items.map((e, i) => (
          <Reveal as="li" key={i} delay={i * 80} className="relative pl-9">
              <span
                className={`absolute top-6 left-0 size-[15px] rounded-full border-2 ${
                  e.current ? "border-sky bg-sky/30" : "border-sky/40 bg-ink-900"
                }`}
                aria-hidden="true"
              />
              <div className="panel p-5 sm:p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-[17px] font-medium">{e.school}</h3>
                  <span className="text-sm whitespace-nowrap text-fog">{e.period}</span>
                </div>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                  <p className="text-mist">
                    {e.program} <span className="text-fog">· {e.location}</span>
                  </p>
                  <span className="rounded-full bg-sky/10 px-3 py-1 text-sm font-medium whitespace-nowrap text-sky">
                    {e.score}
                  </span>
                </div>
              </div>
          </Reveal>
        ))}
      </ol>
    </div>
  );
}

/** A band holding one block, or two side by side (certifications next to education). */
export function SideBySide({ tinted, children, pair }: { tinted: boolean; children: React.ReactNode; pair: boolean }) {
  return (
    <section className={`band border-t border-line ${tinted ? "bg-ink-950/40" : ""}`}>
      <div className={`container-page ${pair ? "grid gap-16 lg:grid-cols-2 lg:gap-20" : ""}`}>{children}</div>
    </section>
  );
}
