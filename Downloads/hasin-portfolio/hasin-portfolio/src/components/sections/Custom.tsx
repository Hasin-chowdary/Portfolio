import { ArrowUpRight } from "lucide-react";
import type { CustomData } from "@/lib/siteTypes";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import type { SectionShell } from "./types";

/** A free-form section you add from the editor: a heading and a grid of cards. */
export function Custom({ shell, data }: { shell: SectionShell; data: CustomData }) {
  const items = (data.items ?? []).filter((c) => !c.hidden && (c.title || c.body || c.image));
  return (
    <section id={shell.id} className={`band border-t border-line ${shell.tinted ? "bg-ink-950/40" : ""}`}>
      <div className="container-page">
        <Reveal>
          <SectionHeading kicker={shell.kicker} title={shell.title} lede={shell.lede} />
        </Reveal>
        {items.length > 0 && (
          <div className="grid gap-5 md:grid-cols-2">
            {items.map((c, i) => (
              <Reveal key={i} delay={(i % 2) * 100}>
                <div className="panel h-full overflow-hidden">
                  {c.image && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={c.image} alt="" className="aspect-[16/9] w-full object-cover" loading="lazy" />
                  )}
                  <div className="p-6 sm:p-7">
                    {c.title && <h3 className="text-xl font-medium">{c.title}</h3>}
                    {c.subtitle && <p className="mt-1 text-sm text-fog">{c.subtitle}</p>}
                    {c.body && <p className="mt-3 whitespace-pre-line text-mist">{c.body}</p>}
                    {c.linkUrl && (
                      <a
                        href={c.linkUrl}
                        {...(c.linkUrl.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-sky hover:text-white"
                      >
                        {c.linkLabel || "Open link"} <ArrowUpRight className="size-4" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
