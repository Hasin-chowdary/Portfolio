"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useState } from "react";

type Shot = { src: string; alt: string; caption: string; srcSet?: string };

/**
 * One screenshot at a time, with previous and next arrows at the middle left and right,
 * the caption underneath and a "2 of 5" counter. Works with the arrow keys and with swipes.
 */
export function ScreenshotCarousel({ shots, title }: { shots: Shot[]; title: string }) {
  const [index, setIndex] = useState(0);
  const touchX = useRef<number | null>(null);
  const count = shots.length;
  const go = (d: number) => setIndex((i) => (i + d + count) % count);
  const shot = shots[index];

  return (
    <section
      className="mt-12"
      aria-roledescription="carousel"
      aria-labelledby="screenshots-heading"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(-1);
        if (e.key === "ArrowRight") go(1);
      }}
    >
      <h2 id="screenshots-heading" className="text-2xl font-light">
        Screenshots
        <span className="sr-only"> of {title}</span>
      </h2>
      <div className="mx-auto mt-5 max-w-4xl">
      <div
        className="relative overflow-hidden rounded-2xl border border-line bg-ink-950"
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
          touchX.current = null;
        }}
      >
        {shots.map((s, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={s.src}
            src={s.src}
            srcSet={s.srcSet}
            sizes="(min-width: 960px) 896px, 100vw"
            alt={s.alt || s.caption}
            width={1600}
            height={900}
            loading={i === 0 ? "eager" : "lazy"}
            fetchPriority={i === 0 ? "high" : undefined}
            decoding="async"
            aria-hidden={i !== index}
            className={`mx-auto aspect-[16/9] max-h-[55vh] w-full object-contain ${i === index ? "block" : "hidden"}`}
          />
        ))}

        {count > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous screenshot"
              className="absolute left-2 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-line bg-ink-900/85 text-white shadow-lg backdrop-blur transition-colors hover:border-sky hover:text-sky sm:left-4 sm:size-12"
            >
              <ChevronLeft className="size-6" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next screenshot"
              className="absolute right-2 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-line bg-ink-900/85 text-white shadow-lg backdrop-blur transition-colors hover:border-sky hover:text-sky sm:right-4 sm:size-12"
            >
              <ChevronRight className="size-6" aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      <div className="mt-3 flex items-start justify-between gap-4">
        <p className="text-[14px] text-mist" aria-live="polite">
          {shot.caption}
        </p>
        {count > 1 && (
          <p className="shrink-0 text-[13px] tabular-nums text-fog">
            {index + 1} of {count}
          </p>
        )}
      </div>
      </div>
    </section>
  );
}
