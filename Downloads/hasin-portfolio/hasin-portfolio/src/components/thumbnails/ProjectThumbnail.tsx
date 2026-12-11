import type { ThumbnailKind } from "@/data/projects";
import { ClassificationArt } from "./ClassificationArt";
import { RoadGraph } from "./RoadGraph";
import { ScheduleArt } from "./ScheduleArt";

/**
 * Project visual. These are drawn illustrations, labelled as such.
 * To use real screenshots later, put them in /public/projects and swap this
 * component's output for an <img> (see README).
 */
export function ProjectThumbnail({
  kind,
  id,
  className = "",
  animated = false,
  image,
}: {
  kind: ThumbnailKind;
  id: string;
  className?: string;
  animated?: boolean;
  /** A real screenshot. When given, it replaces the illustration. */
  image?: { src: string; alt: string; srcSet?: string };
}) {
  if (image) {
    return (
      <div className={`relative overflow-hidden bg-ink-950 ${className}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image.src}
          srcSet={image.srcSet}
          sizes="(min-width: 1024px) 600px, 100vw"
          alt={image.alt}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-[70%_center] transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
    );
  }
  return (
    <div
      className={`relative overflow-hidden bg-[radial-gradient(circle_at_30%_20%,rgba(143,211,255,0.12),transparent_60%)] bg-ink-950 ${className}`}
    >
      <div className="absolute inset-0 flex items-center justify-center p-4 transition-transform duration-500 group-hover:scale-[1.03]">
        {kind === "traffic" && <RoadGraph id={id} animated={animated} seed={11} className="h-[118%] w-auto max-w-none" />}
        {kind === "classification" && <ClassificationArt className="h-full w-full max-w-[420px]" />}
        {kind === "schedule" && <ScheduleArt className="h-full w-full max-w-[420px]" />}
      </div>
      <span className="absolute bottom-3 left-3 rounded-full bg-ink-950/80 px-2.5 py-1 text-[11px] text-fog backdrop-blur">
        Illustration
      </span>
    </div>
  );
}
