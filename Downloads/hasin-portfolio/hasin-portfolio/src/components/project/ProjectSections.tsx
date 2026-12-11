import { ArrowRight } from "lucide-react";
import type { Project, Metric } from "@/data/projects";
import { TagList } from "../ui/Tag";

/** "Name: detail" → ["Name", "detail"]; anything else → [text, ""]. */
export function splitLabel(text: string): [string, string] {
  const m = text.match(/^([^:]{2,48}):\s+(.+)$/);
  return m ? [m[1], m[2]] : [text, ""];
}

// Six items read better as two rows of three than as four plus two.
const flowCols = (n: number) =>
  ({ 1: "lg:grid-cols-1", 2: "lg:grid-cols-2", 3: "lg:grid-cols-3", 4: "lg:grid-cols-4", 5: "lg:grid-cols-5" } as Record<number, string>)[n] ?? "lg:grid-cols-6";

const lgCols = (n: number) => (n === 3 || n === 6 ? "lg:grid-cols-3" : n >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-2");

/**
 * Key numbers. Without groups this is the original joined strip; with groups each group gets
 * its own small heading and a row of cards, so numbers from different stages are never mixed.
 */
export function MetricsBlock({ metrics }: { metrics: Metric[] }) {
  if (!metrics.length) return null;
  const grouped = metrics.some((m) => m.group?.trim());

  if (!grouped) {
    return (
      <dl className={`mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line grid-cols-2 ${metrics.length > 3 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
        {metrics.map((m) => (
          <div key={m.label} className="flex flex-col-reverse bg-ink-850 p-5 sm:p-6">
            <dt className="mt-1 text-sm text-fog">{m.label}</dt>
            <dd className="text-[clamp(1.5rem,3vw,2.2rem)] font-light whitespace-nowrap text-white">{m.value}</dd>
          </div>
        ))}
      </dl>
    );
  }

  const groups: { name: string; items: Metric[] }[] = [];
  for (const m of metrics) {
    const name = m.group?.trim() || "";
    const g = groups.find((x) => x.name === name);
    if (g) g.items.push(m);
    else groups.push({ name, items: [m] });
  }

  return (
    <section className="mt-16" aria-labelledby="key-numbers">
      <h2 id="key-numbers" className="text-2xl font-light">Key numbers</h2>
      <div className="mt-6 space-y-8">
        {groups.map((g) => (
          <div key={g.name || "other"}>
            {g.name && <h3 className="text-sm font-medium tracking-wide text-sky">{g.name}</h3>}
            <dl className={`mt-3 grid grid-cols-2 gap-3 md:grid-cols-3 ${lgCols(g.items.length)}`}>
              {g.items.map((m) => (
                <div key={m.label} className="panel flex flex-col-reverse p-5">
                  <dt className="mt-1 text-sm leading-snug text-fog">{m.label}</dt>
                  <dd className="text-[clamp(1.4rem,2.6vw,2rem)] font-light whitespace-nowrap text-white">{m.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </section>
  );
}

/** A main flow of steps (left to right on wide screens, top to bottom on phones) plus supporting component boxes. */
export function ArchitectureBlock({ architecture }: { architecture: NonNullable<Project["architecture"]> }) {
  const { heading, lede, flow, groups } = architecture;
  return (
    <section className="mt-16" aria-labelledby="architecture">
      <h2 id="architecture" className="text-2xl font-light">{heading || "Architecture"}</h2>
      {lede && <p className="mt-3 max-w-3xl text-[16.5px] leading-relaxed text-mist">{lede}</p>}

      {flow.length > 0 && (
        // Same card grid as "How it fits together", so the two rows of steps line up.
        <ol className={`mt-6 grid gap-3 sm:grid-cols-2 ${flowCols(flow.length)}`} aria-label="Main data flow">
          {flow.map((step, i) => {
            const [name, detail] = splitLabel(step);
            const last = i === flow.length - 1;
            return (
              <li key={step} className={`panel relative p-5 ${last ? "border-sky/50 bg-sky/10" : ""}`}>
                <div className="flex items-start gap-2">
                  <span className="mt-2 size-2 shrink-0 rounded-full bg-sky" aria-hidden="true" />
                  <h3 className="font-medium leading-snug">{name}</h3>
                  {!last && <ArrowRight className="ml-auto mt-1 hidden size-4 shrink-0 text-fog lg:block" aria-hidden="true" />}
                </div>
                {detail && <p className="mt-2 text-sm leading-relaxed text-fog">{detail}</p>}
              </li>
            );
          })}
        </ol>
      )}

      {groups.length > 0 && (
        <div className={`mt-6 grid gap-3 sm:grid-cols-2 ${lgCols(groups.length)}`}>
          {groups.map((g) => (
            <div key={g.title} className="panel p-5">
              <h3 className="font-medium text-white">{g.title}</h3>
              <ul className="mt-3 space-y-2">
                {g.items.map((item) => {
                  const [name, detail] = splitLabel(item);
                  return (
                    <li key={item} className="flex gap-2.5 text-[14.5px] leading-snug text-mist">
                      <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-sky" aria-hidden="true" />
                      <span>
                        {detail ? (
                          <>
                            <strong className="font-medium text-white">{name}</strong>: {detail}
                          </>
                        ) : (
                          name
                        )}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

/** Tech stack grouped by area, as a grid of small cards. */
export function TechGroupsBlock({ groups }: { groups: NonNullable<Project["techGroups"]> }) {
  return (
    <section className="mt-16" aria-labelledby="stack">
      <h2 id="stack" className="text-2xl font-light">Tech stack</h2>
      <div className={`mt-6 grid gap-3 sm:grid-cols-2 ${lgCols(groups.length)}`}>
        {groups.map((g) => (
          <div key={g.name} className="panel p-5">
            <h3 className="text-[13px] font-medium tracking-wide text-sky">{g.name}</h3>
            <TagList items={g.items} className="mt-3" />
          </div>
        ))}
      </div>
    </section>
  );
}
