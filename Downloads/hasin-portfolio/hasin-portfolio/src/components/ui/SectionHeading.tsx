import type { ReactNode } from "react";

export function SectionHeading({
  kicker,
  title,
  lede,
  action,
}: {
  kicker?: string;
  title?: string;
  lede?: string;
  action?: ReactNode;
}) {
  if (!kicker?.trim() && !title?.trim() && !lede?.trim() && !action) return null;
  return (
    <div className="mb-9 flex flex-col gap-6 sm:mb-10 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        {kicker?.trim() && (
          <p className="mb-3 flex items-center gap-2 text-sm font-medium text-sky">
            <span className="h-px w-6 bg-sky/60" aria-hidden="true" />
            {kicker}
          </p>
        )}
        {title?.trim() && <h2 className="text-[clamp(2rem,4vw,2.9rem)] font-light leading-[1.08] tracking-tight">{title}</h2>}
        {lede?.trim() && <p className="mt-4 text-[17px] text-fog">{lede}</p>}
      </div>
      {action}
    </div>
  );
}
